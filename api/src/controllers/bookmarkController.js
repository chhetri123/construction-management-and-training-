const bookmarkSchema = require("../model/bookmarkSchems");
const CourseSchema = require("../model/CourseSchema");
const catchAsync = require("../utils/catchAsync");
const { success, error } = require("../utils/responseHandler");

const toggleBookmark = catchAsync(async (req, res) => {
  const userId = req.user._id;
  const { courseId } = req.body;

  const courseExists = await CourseSchema.exists({ _id: courseId });
  if (!courseExists) {
    return error(res, 404, "Course not found");
  }

  const existingBookmark = await bookmarkSchema.findOne({
    user: userId,
    course: courseId,
  });

  if (existingBookmark) {
    // Remove bookmark if it exists
    await bookmarkSchema.findOneAndDelete({
      user: userId,
      course: courseId,
    });

    success(res, 200, "Bookmark removed successfully", {
      bookmarked: false,
    });
  } else {
    // Create bookmark if it doesn't exist
    const bookmark = await bookmarkSchema.create({
      user: userId,
      course: courseId,
    });

    success(res, 201, "Bookmark created successfully", {
      bookmarked: true,
      bookmark,
    });
  }
});

const getAllBookmarksByUser = catchAsync(async (req, res) => {
  const userId = req.user._id;
  const bookmarks = await bookmarkSchema
    .find({ user: userId })
    .populate("course", "title slug code thumbnail_img duration price")
    .lean(); // Use lean() for better performance when no document modification is needed
  success(res, 200, "Bookmarks fetched successfully", bookmarks);
});

module.exports = {
  toggleBookmark,
  getAllBookmarksByUser,
};
