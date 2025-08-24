const EnrollSchema = require("../model/EnrollSchema");
const ScheduleSchema = require("../model/ScheduleSchema");
const catchAsync = require("../utils/catchAsync");
const { success, error } = require("../utils/responseHandler");
const Pagination = require("../utils/Pagination");

const enrollment = catchAsync(async (req, res) => {
  const { scheduleId } = req.params;
  const userId = req.user._id;
  if (!req.user.kyc_verified) {
    return error(res, 403, "Please verify your account before enrolling !");
  }

  const schedule = await ScheduleSchema.findById(scheduleId).populate("enroll");
  if (!schedule) {
    return error(res, 404, "Schedule not found");
  }

  const alreadyEnrolled = schedule.enroll.some(
    (enrollment) => enrollment.user.toString() === userId.toString()
  );
  if (alreadyEnrolled) {
    return error(res, 403, "You have already enrolled in this schedule");
  }

  if (schedule.enroll.length >= schedule.capacity) {
    return error(res, 403, "Class Date is full. Please choose another one.");
  }

  const enrollment = new EnrollSchema({
    course: schedule.course,
    user: userId,
    schedule: schedule._id,
  });

  const savedEnrollment = await enrollment.save();

  schedule.enroll.push(savedEnrollment._id);
  await schedule.save();

  success(res, 200, "Enrollment successful");
});

const fetchEnrollments = catchAsync(async (req, res) => {
  const pagination = new Pagination(EnrollSchema, req.query)
    .addFilters(["course", "user", "schedule"])
    .addPopulate([
      {
        path: "user",
        populate: {
          path: "kyc",
          select: "phone_no",
        },
      },
      {
        path: "course",
        select: "title price status",
      },
      "schedule",
    ]);

  const result = await pagination.exec();

  success(res, 200, "Enrollments fetched successfully.", {
    enrollments: result.data,
    pagination: result.pagination,
  });
});

module.exports = { enrollment, fetchEnrollments };
