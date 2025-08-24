const courseSchema = require("../model/CourseSchema");
const slugify = require("slugify");
const { success, error } = require("../utils/responseHandler");
const catchAsync = require("../utils/catchAsync");
const ApiError = require("../utils/ApiError");
const Pagination = require("../utils/Pagination");

const addCourse = catchAsync(async (req, res) => {
  const {
    title,
    code,
    overview,
    description,
    duration,
    price,
    isCertificateProvided,
    benefits,
    language,
    syllabus,
    thumbnail_img,
  } = req.body;

  const existingCode = await courseSchema.findOne({ code });

  if (existingCode) {
    throw new ApiError(403, "Course Code already exists.");
  }

  const newCourse = new courseSchema({
    title,
    slug: slugify(title, { lower: true, strict: true }),
    code,
    overview,
    description,
    duration,
    language,
    thumbnail_img,
    price,
    isCertificateProvided,
    benefits,
    syllabus,
  });

  await newCourse.save();

  success(res, 200, "Course Added Successfully");
});

const thumbNail = catchAsync(async (req, res) => {
  const file = req.file;
  if (file) {
    const thumbNail = `/uploads/thumbnail/${file.filename}`;
    return success(res, 200, "Thumbnail uploaded successfully", { thumbNail });
  }
  return error(res, 400, "Failed to upload file");
});

const editCourse = catchAsync(async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  // If nothing to update
  if (!updates || Object.keys(updates).length === 0) {
    throw new ApiError(400, "No Data available to update");
  }

  // If the updates include a new title, update the slug as well
  if (updates.title) {
    updates.slug = slugify(updates.title, { lower: true, strict: true });
  }

  const updatedCourse = await courseSchema.findByIdAndUpdate(id, {
    $set: updates,
  });

  if (!updatedCourse) {
    throw new ApiError(404, "Course not available");
  }

  success(res, 200, "Courses updated successfully", { updatedCourse });
});

const deleteCourse = catchAsync(async (req, res) => {
  const { id } = req.params;

  const deletedCourse = await courseSchema.findByIdAndDelete(id);

  if (!deletedCourse) {
    throw new ApiError(404, "Course Not Found !");
  }

  success(res, 200, "Course Deleted Successfully");
});

const courseDetails = catchAsync(async (req, res) => {
  const { courseId } = req.params;

  const course = await courseSchema.findById(courseId).populate({
    path: "schedules",
    select: "-course", // Exclude course field to prevent circular reference
    populate: {
      path: "tutor",
      select: "first_name last_name profile_url",
    },
  });
  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  const now = new Date();

  const runningCourses = course.schedules.filter((schedule) => {
    const startDate = new Date(schedule.start_date);
    const endDate = new Date(schedule.end_date);
    return startDate <= now && now <= endDate;
  });
  const totalRunning = runningCourses.length;
  const totalEnrolled = course.schedules.reduce(
    (a, b) => a + b.enroll.length,
    0
  );

  const totalPrice = totalEnrolled * course.price;
  success(res, 200, "Course Details fetched successfully.", {
    course,
    totalEnrolled,
    feeCollection: totalPrice,
    totalRunning,
  });
});

const updateStatus = catchAsync(async (req, res) => {
  const courseId = req.params.id;
  const { status } = req.body;
  const course = await courseSchema.findById(courseId);
  if (!course) {
    return error(res, 404, "Course not found");
  }
  course.status = status;
  await course.save();
  success(res, 200, "Course status updated successfully.", course);
});

const getCoursesByAdmin = catchAsync(async (req, res) => {
  const data = new Pagination(courseSchema, req.query);

  const pagination = data
    .addFilters(["title", "code", "description"])
    .addSelect("title createdAt status price syllabus thumbnail_img duration")
    .addPopulate({
      path: "schedules",
    });

  const [result, activeCourses] = await Promise.all([
    pagination.exec(),
    courseSchema.countDocuments({ status: "active" }),
  ]);

  const { data: courses, pagination: paginationInfo } = result;
  const coursesWithEnrollment = courses.map((course) => {
    const totalEnrolled = course.schedules.reduce(
      (total, schedule) =>
        total + (schedule.enroll ? schedule.enroll.length : 0),
      0
    );
    return {
      ...course.toObject(),
      totalEnrolled,
      schedules: undefined,
    };
  });

  if (!courses.length) {
    return error(res, 200, "No courses available");
  }

  success(res, 200, "Courses fetched", {
    courses: coursesWithEnrollment,
    activeCourses,
    pagination: paginationInfo,
  });
});
// Public Routes
//public
const publicCourseDetails = catchAsync(async (req, res) => {
  const { slug } = req.params;
  const course = await courseSchema
    .findOne({
      slug,
      status: "active",
    })
    .populate({
      path: "schedules",
      select: "tutor course start_date language ",
      populate: {
        path: "tutor",
        select: "first_name last_name profile_url",
      },
    });

  if (!course) {
    throw new ApiError(404, "Course Not Found");
  }

  success(res, 200, "Public Course Detail fetched successfully.", { course });
});

const getAllCourses = catchAsync(async (req, res) => {
  const pagination = new Pagination(courseSchema, req.query);

  // Add the base filter for active courses
  pagination.query = {
    ...pagination.query,
    status: "active",
  };

  const result = await pagination
    .addFilters(["title", "language", "code"])
    .addSelect(
      "-schedules -description -overview -benefits -isCertificateProvided"
    )
    .exec();

  if (!result) {
    return error(res, 404, "No courses available");
  }

  success(res, 200, "Courses fetched", {
    courses: result.data,
    pagination: result.pagination,
  });
});

module.exports = {
  addCourse,
  thumbNail,
  getAllCourses,
  editCourse,
  deleteCourse,
  courseDetails,
  publicCourseDetails,
  updateStatus,
  getCoursesByAdmin,
};
