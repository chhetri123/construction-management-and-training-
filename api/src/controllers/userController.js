const User = require("../model/UserSchema");
const catchAsync = require("../utils/catchAsync");
const Pagination = require("../utils/Pagination");
const { success, error } = require("../utils/responseHandler");
const Enrollment = require("../model/EnrollSchema");
const KYCschema = require("../model/KYCschema");
const ScheduleSchema = require("../model/ScheduleSchema");
const emailService = require("./../services/email");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const { frontend_login_url } = require("./../config/index");

const addUser = catchAsync(async (req, res) => {
  const { email, role } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return error(res, 400, "Email already registered. Use a different one.");
  }

  const kycData = new KYCschema({ ...req.body, status: "verified" });
  await kycData.save();

  let plainPassword, hashedPassword;

  if (role === "student") {
    plainPassword = crypto.randomBytes(4).toString("hex"); //
    hashedPassword = await bcrypt.hash(plainPassword, 12);
    await emailService.sendWelcomeEmail(user.email, {
      name: user.first_name,
      password: plainPassword,
      loginUrl: `${frontend_login_url}`,
    });
  }

  const user = new User({
    first_name: req.body.legal_name.split(" ")[0],
    last_name: req.body.legal_name.split(" ").slice(1).join(" "),
    email,
    role,
    password: hashedPassword || undefined,
    kyc: kycData._id,
    kyc_verified: true,
  });

  if (role === "tutor") {
    user.language = req.body.language;
    user.profile_url = kycData.passport_profile;
  }

  await user.save();

  success(res, 200, `${role} added successfully`);
});

const getUsers = catchAsync(async (req, res) => {
  const { role } = req.query;

  if (!role) {
    return error(res, 400, "Provide the role!!");
  }

  const pagination = new Pagination(User, req.query);

  pagination.query.role = role;

  const result = await pagination
    .addFilters(["role", "email", "first_name", "first_name", "status"])
    .exec();

  return success(res, 200, "Users fetched successfully.", {
    results: result.data,
    pagination: result.pagination,
  });
});
const getPublicTutors = catchAsync(async (req, res) => {
  const pagination = new Pagination(User, req.query);
  pagination.query = {
    role: "tutor",
  };
  const result = await pagination
    .addFilters(["role", "email", "first_name", "first_name"])
    .exec();

  success(res, 200, "Tutors fetched successfully.", {
    results: result.data,
    pagination: result.pagination,
  });
});
const editUser = catchAsync(async (req, res) => {
  const { id } = req.params;

  const targetUser = await User.findById(id).populate("kyc");
  if (!targetUser) {
    return error(res, 404, "User not found.");
  }

  let updated;
  if (!targetUser.kyc) {
    const newKyc = new KYCschema({ ...req.body, status: "verified" });
    updated = await newKyc.save();
    targetUser.kyc = updated._id;
  } else {
    updated = await KYCschema.findByIdAndUpdate(targetUser.kyc._id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return error(res, 404, "KYC update failed");
    }
  }
  // Update user details
  targetUser.first_name = req.body.legal_name.split(" ")[0];
  targetUser.last_name = req.body.legal_name.split(" ").slice(1).join(" ");
  targetUser.profile_url = req.body.passport_profile;
  targetUser.language = req.body.language;
  await targetUser.save();
  success(res, 200, `Data successfully updated.`, updated);
});

const changeUserStatus = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  // Validate status
  const allowedStatuses = ["active", "banned", "deactivated"];
  if (!status || !allowedStatuses.includes(status)) {
    return error(
      res,
      400,
      `Invalid status. Allowed statuses are: ${allowedStatuses.join(", ")}`
    );
  }

  const targetUser = await User.findById(id);
  if (!targetUser) {
    return error(res, 404, "User not found.");
  }
  targetUser.status = status;
  await targetUser.save();

  success(res, 200, `User status successfully updated to ${status}.`);
});

const userProfile = catchAsync(async (req, res) => {
  const curreUser = req.user._id;
  const user = await User.findById(curreUser).populate("kyc");
  success(res, 200, "User Profile Fetched Successfully", { user });
});

const getUserbyId = catchAsync(async (req, res) => {
  const curreUser = req.params.id;
  const user = await User.findById(curreUser).populate("kyc");
  success(res, 200, "User Profile Fetched Successfully", { user });
});

const getEnrolledCourse = catchAsync(async (req, res) => {
  const userId = req.user._id;
  const enrollments = await Enrollment.find({ user: userId })
    .populate({
      path: "course",
      select: "title slug duration price thumbnail_img syllabus",
    })
    .populate({
      path: "schedule",
      select: "start_date end_date time capacity language",
      match: { _id: { $ne: null } }, // skip if schedule id is not found
    })
    .sort({ createdAt: -1 });

  if (!enrollments || enrollments.length === 0) {
    return success(res, 200, "No enrolled courses found", {
      enrolledCourses: [],
      totalEnrollments: 0,
    });
  }

  const enrolledCourses = enrollments.map((enrollment) => ({
    course: {
      id: enrollment.course._id,
      title: enrollment.course.title,
      slug: enrollment.course.slug,
      duration: enrollment.course.duration,
      price: enrollment.course.price,
      thumbnail_img: enrollment.course.thumbnail_img,
      syllabus: enrollment.course.syllabus.length,
    },
    status: (() => {
      // Check if schedule exists
      if (!enrollment.schedule) {
        return "N/A";
      }

      const now = new Date();
      const startDate = new Date(enrollment.schedule.start_date);
      const endDate = new Date(enrollment.schedule.end_date);
      if (now >= startDate && now <= endDate) {
        return "running";
      } else if (now < startDate) {
        return "upcoming";
      } else {
        return "completed";
      }
    })(),
    enrolledAt: enrollment.createdAt,
  }));

  success(res, 200, "Enrolled courses fetched successfully", {
    enrolledCourses,
    totalEnrollments: enrolledCourses.length,
  });
});

const tutorProfile = catchAsync(async (req, res) => {
  const { id } = req.params;

  const tutor = await User.findById(id).populate("kyc");

  if (!tutor) {
    return error(res, 404, "Tutor not found.");
  }

  if (tutor.role !== "tutor") {
    return error(res, 400, "This user is not a tutor.");
  }

  const scheduledCourses = await ScheduleSchema.find({ tutor: id })
    .select("-enroll")
    .populate({
      path: "course",
      select: "title thumbnail_img",
    })
    .sort({ start_date: 1 });
  success(res, 200, "Tutor Profile Fetched Successfully", {
    tutor,
    scheduledCourses,
  });
});
const getStudentDetails = catchAsync(async (req, res) => {
  const userId = req.params.id;
  const user = await User.findById(userId).populate("kyc");
  if (!user) {
    error(res, 404, "User not found");
  }

  const enrollments = await Enrollment.find({ user: userId })
    .populate({
      path: "course",
      select: "title duration language",
    })
    .populate({
      path: "schedule",
      select: "start_date end_date language",
    })
    .sort({ createdAt: -1 });
  success(res, 200, "Student details fetched successfully", {
    user,
    enrollments,
  });
});

const passwordUpdate = catchAsync(async (req, res) => {
  const { old_password, new_password } = req.body;
  const user = await User.findById(req.user._id).select("+password");

  if (!user) {
    return error(res, 404, "User not found");
  }

  const isPasswordValid = await bcrypt.compare(old_password, user.password);
  if (!isPasswordValid) {
    return error(res, 401, "Current password is incorrect");
  }
  const hashedPassword = await bcrypt.hash(new_password, 10);
  user.password = hashedPassword;
  await user.save();

  success(res, 200, "Password updated successfully");
});

module.exports = {
  addUser,
  editUser,
  getUsers,
  userProfile,
  getEnrolledCourse,
  tutorProfile,
  getStudentDetails,
  getUserbyId,
  getPublicTutors,
  passwordUpdate,
  changeUserStatus,
};
