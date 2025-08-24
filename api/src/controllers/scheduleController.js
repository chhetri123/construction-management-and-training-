const scheduleSchema = require("../model/ScheduleSchema");
const User = require("../model/UserSchema");
const { success, error } = require("../utils/responseHandler");
const catchAsync = require("../utils/catchAsync");
const Pagination = require("../utils/Pagination");

const courseSchema = require("../model/CourseSchema");

const addSchedule = catchAsync(async (req, res) => {
  const { start_date, end_date, time, capacity, course, language, tutor } =
    req.body;

  const assignedTutor = await User.findOne({ _id: tutor, role: "tutor" });
  if (!tutor) {
    return error(res, 400, "Tutor not available");
  }

  const assignedCourse = await courseSchema.findById(course);
  if (!course) {
    return error(res, 400, "Course not found");
  }

  const existingSchedule = await scheduleSchema.findOne({
    course: assignedCourse,
    start_date: start_date,
    language: language,
  });

  if (existingSchedule) {
    return error(
      res,
      400,
      "A schedule already exists for this course on the given start date"
    );
  }

  // Create the new schedule
  const schedule = new scheduleSchema({
    start_date,
    end_date,
    time,
    capacity,
    language,
    tutor: assignedTutor._id,
    course: assignedCourse._id,
  });

  const scheduleData = await schedule.save();

  await courseSchema.findByIdAndUpdate(assignedCourse, {
    $push: { schedules: scheduleData._id },
  });

  // Success response
  success(res, 200, "Schedule added successfully", { schedule: scheduleData });
});

const getSchedule = catchAsync(async (req, res) => {
  const pagination = new Pagination(scheduleSchema, req.query).addPopulate([
    "tutor",
    "course",
  ]);

  const result = await pagination.exec();
  success(res, 200, "Schedules fetched successfully", {
    schedules: result.data,
    pagination: result.pagination,
  });
});

// Controller to get schedules by course with pagination
const getScheduleByCourse = catchAsync(async (req, res) => {
  const { courseId } = req.params;
  if (!courseId) {
    return error(res, 400, "Course ID is required");
  }
  const queryParams = { ...req.query };

  const pagination = new Pagination(scheduleSchema, queryParams).addFilters([
    "course",
    "language",
    "tutor",
    "start_date",
    "end_date",
  ]);
  pagination.query = {
    course: courseId,
  };
  const result = await pagination.exec();

  success(res, 200, "Schedules fetched successfully", {
    schedules: result.data,
    pagination: result.pagination,
  });
});

const getScheduleById = catchAsync(async (req, res) => {
  const schedules = await scheduleSchema
    .findById(req.params.id)
    .populate("course", "title  price slug")
    .select("-enroll");
  success(res, 200, "Schedules fetched successfully", { schedules });
});

const editSchedule = catchAsync(async (req, res) => {
  const { id } = req.params;
  const schedule = req.body;
  const courseSchedule = await scheduleSchema.findById(id);
  const existingSchedule = await scheduleSchema.findOne({
    course: courseSchedule.course,
    start_date: schedule.start_date,
    language: schedule.language,
    tutor: schedule.tutor,
    _id: { $ne: id },
  });
  if (existingSchedule) {
    return error(
      res,
      400,
      "A schedule already exists for this course on the given start date"
    );
  }

  await scheduleSchema.findByIdAndUpdate(
    id,
    {
      $set: {
        start_date: schedule.start_date,
        end_date: schedule.end_date,
        time: schedule.time,
        capacity: schedule.capacity,
        language: schedule.language,
        tutor: schedule.tutor,
      },
    },
    { new: true }
  );
  success(res, 200, " Schedule Updated Successfully");
});
const deleteSchedule = catchAsync(async (req, res) => {
  const { id } = req.params;

  const deletedSchedule = await scheduleSchema.findByIdAndDelete(id);

  if (!deletedSchedule) {
    return error(res, 404, "Schedule Not Found !");
  }

  await courseSchema.findByIdAndUpdate(deletedSchedule.course, {
    $pull: { schedules: id },
  });

  success(res, 200, "Schedule Deleted Successfully");
});

const getTutorsByCourse = catchAsync(async (req, res) => {
  const { courseId } = req.params;

  // Find all schedules for the given course, populate tutor fields
  const schedules = await scheduleSchema.find({ course: courseId }).populate({
    path: "tutor",
    select: "_id first_name last_name profile_url",
  });

  const tutorMap = {};
  schedules.forEach((schedule) => {
    if (!schedule.tutor) return;

    const tutorId = schedule.tutor._id.toString();
    const language = schedule.language;

    if (!tutorMap[tutorId]) {
      tutorMap[tutorId] = {
        _id: schedule.tutor._id,
        first_name: schedule.tutor.first_name,
        last_name: schedule.tutor.last_name,
        profile_url: schedule.tutor.profile_url,
        languages: [language],
      };
    } else {
      if (!tutorMap[tutorId].languages.includes(language)) {
        tutorMap[tutorId].languages.push(language);
      }
    }
  });
  const tutors = Object.values(tutorMap);
  success(res, 200, "Tutors fetched successfully", tutors);
});

module.exports = {
  addSchedule,
  getSchedule,
  editSchedule,
  deleteSchedule,
  getScheduleById,
  getScheduleByCourse,
  getTutorsByCourse,
};
