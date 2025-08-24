const moment = require("moment");
const scheduleSchema = require("../model/ScheduleSchema");
const courseSchema = require("../model/CourseSchema");
const User = require("../model/UserSchema");
const { success } = require("../utils/responseHandler");
const catchAsync = require("../utils/catchAsync");

const generateDate = (
  start,
  end,
  tutor,
  profile,
  tutorId,
  courseId,
  courseTitle,
  time
) => {
  const dates = [];
  let currentDate = moment(start);
  const lastDate = moment(end);

  while (currentDate <= lastDate) {
    dates.push({
      date: currentDate.format("YYYY-MM-DD"),
      tutor,
      profile,
      tutorId,
      courseId,
      courseTitle,
      time,
    });
    currentDate = currentDate.add(1, "days");
  }

  return dates;
};

const calenderStat = catchAsync(async (req, res) => {
  const { date } = req.query; // expects "YYYY-MM"
  const targetMonth = date ? moment(date, "YYYY-MM") : moment(); // default: current month

  const schedules = await scheduleSchema
    .find()
    .populate({
      path: "tutor",
      select: "first_name last_name profile_url",
    })
    .populate({ path: "course", select: "_id title" });

  const allEntries = schedules.flatMap((schedule) => {
    const firstName = schedule?.tutor?.first_name;
    const lastName = schedule?.tutor?.last_name;
    const tutorId = schedule?.tutor?._id;
    const fullName = `${firstName} ${lastName}`.trim();

    const profile = schedule?.tutor?.profile_url;
    const courseId = schedule?.course?._id;
    const courseTitle = schedule?.course?.title;
    const time = schedule?.time;

    if (!schedule.start_date || !schedule.end_date) return [];

    return generateDate(
      schedule.start_date,
      schedule.end_date,
      fullName,
      profile,
      tutorId,
      courseId,
      courseTitle,
      time
    );
  });

  // Filter by selected month
  const filteredEntries = allEntries.filter((entry) => {
    return moment(entry.date).isSame(targetMonth, "month");
  });

  // 📅 Group by date
  const grouped = {};
  filteredEntries.forEach((entry) => {
    if (!grouped[entry.date]) {
      grouped[entry.date] = [];
    }
    grouped[entry.date].push({
      tutor: entry.tutor,
      courseId: entry.courseId,
      tutorId: entry.tutorId,
      profile: entry.profile,
      courseTitle: entry.courseTitle,
      time: entry.time,
    });
  });

  const result = Object.keys(grouped)
    .sort()
    .map((date) => ({
      date,
      schedules: grouped[date],
    }));

  success(
    res,
    200,
    `Schedules for ${targetMonth.format("MMMM YYYY")} fetched successfully`,
    result
  );
});

const totals = catchAsync(async (req, res) => {
  const now = new Date();
  const days = parseInt(req.query.days) || 20;
  const startDate = new Date(now);
  startDate.setDate(now.getDate() - days);

  const totalStudents = await User.countDocuments({ role: "student" });

  const newStudents = await User.countDocuments({
    role: "student",
    createdAt: { $gte: startDate },
  });

  const previousStudents = await User.countDocuments({
    role: "student",
    createdAt: { $lt: startDate },
  });

  const totalStudentPercentIncrease =
    previousStudents === 0
      ? 100
      : Math.ceil((newStudents - previousStudents / previousStudents) * 100);

  const schedules = await scheduleSchema.find().populate("course");

  const newStudentsPercentIncrease =
    previousStudents === 0
      ? 100
      : Math.ceil((newStudents / totalStudents) * 100);

  const totalPriceCollection = schedules.reduce((total, schedule) => {
    const enrollCount = schedule.enroll?.length || null;
    const coursePrice = schedule.course?.price || 0;
    return total + enrollCount * coursePrice;
  }, 0);

  const previousPriceCollection = schedules.reduce((total, schedule) => {
    const enrollCount = schedule.enroll?.length || null;
    const coursePrice = schedule.course?.price || 0;
    const startDate = new Date(schedule.start_date);
    return total + enrollCount * coursePrice * (startDate < startDate ? 1 : 0);
  }, 0);

  const percentPriceIncrease =
    previousPriceCollection === 0
      ? 100
      : Math.ceil(
          (totalPriceCollection -
            previousPriceCollection / previousPriceCollection) *
            100
        );

  const totalCoursesCount = await courseSchema.countDocuments();

  const previousCoursesCount = await courseSchema.countDocuments({
    createdAt: { $lt: startDate },
  });

  const coursePercentIncrease =
    previousCoursesCount === 0
      ? 100
      : Math.ceil(
          ((totalCoursesCount - previousCoursesCount) / previousCoursesCount) *
            100
        );

  success(res, 200, "Total counts fetched successfully", {
    days: days,
    metrices: {
      totalStudents,
      totalStudentPercentIncrease: totalStudentPercentIncrease,
      totalNewStudent: newStudents,
      newStudentsPercentIncrease: newStudentsPercentIncrease,
      totalCourses: totalCoursesCount,
      coursePercentIncrease: coursePercentIncrease,
      totalfeeCollection: totalPriceCollection,
      feeCollectionPercentIncrease: percentPriceIncrease,
    },
  });
});

const courseDetails = catchAsync(async (req, res) => {
  const courses = await courseSchema.aggregate([
    {
      $lookup: {
        from: "schedules",
        localField: "_id",
        foreignField: "course",
        as: "scheduleData",
      },
    },
    {
      $lookup: {
        from: "enrollments",
        localField: "scheduleData.enroll",
        foreignField: "_id",
        as: "enrollmentData",
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "enrollmentData.user",
        foreignField: "_id",
        as: "enrolledUsers",
      },
    },
    {
      $lookup: {
        from: "kycs",
        localField: "enrolledUsers.kyc",
        foreignField: "_id",
        as: "kycData",
      },
    },
    {
      $project: {
        _id: 1,
        title: 1,
        price: 1,
        totalSchedules: { $size: "$scheduleData" },
        totalEnrollments: {
          $reduce: {
            input: "$scheduleData",
            initialValue: 0,
            in: { $add: ["$$value", { $size: "$$this.enroll" }] },
          },
        },
        enrolledUserImages: {
          $slice: [
            {
              $map: {
                input: "$kycData",
                as: "kyc",
                in: "$$kyc.passport_profile",
              },
            },
            3,
          ],
        },
      },
    },
    {
      $project: {
        courseId: "$_id",
        courseTitle: "$title",
        coursePrice: "$price",
        totalSchedules: 1,
        totalEnrollments: 1,
        enrolledUserImages: 1,
      },
    },
  ]);

  success(res, 200, "Course details fetched successfully", courses);
});

const yearlyProfitDetails = catchAsync(async (req, res) => {
  const yearParam = parseInt(req.query.year); // 2023
  const currentYear = isNaN(yearParam) ? new Date().getFullYear() : yearParam;

  const startOfYear = new Date(currentYear, 0, 1);
  const endOfYear = new Date(currentYear, 11, 31);

  const currentSchedules = await scheduleSchema
    .find({
      start_date: { $gte: startOfYear, $lte: endOfYear },
    })
    .populate("course");

  const monthlyStats = Array.from({ length: 12 }, (_, month) => ({
    month: month + 1,
    totalRevenue: 0,
    totalEnrolled: 0,
  }));

  const yearlyStats = {
    totalProfit: 0,
    totalCourses: currentSchedules.length,
  };

  currentSchedules.forEach((schedule) => {
    const monthIndex = schedule.start_date.getMonth();
    const coursePrice = schedule.course?.price || 0;
    const enrollCount = schedule.enroll?.length || 0;
    const revenue = coursePrice * enrollCount;

    monthlyStats[monthIndex].totalRevenue += revenue;
    monthlyStats[monthIndex].totalEnrolled += enrollCount;
    yearlyStats.totalProfit += revenue;
  });

  success(res, 200, "Yearly profit details fetched successfully", {
    ...yearlyStats,
    monthlyBreakdown: monthlyStats,
  });
});

module.exports = {
  calenderStat,
  totals,
  courseDetails,
  yearlyProfitDetails,
};
