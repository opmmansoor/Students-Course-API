import Course from "../models/course.js";
import Enrollment from "../models/entrollment.js";

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// CREATE COURSE
export const createCourse = async (data) => {
  const { title, description, instructor, duration, tags } = data;

  // Validate required fields
  if (!title || !description || !instructor || !duration) {
    const error = new Error("Please provide all required fields");
    error.statusCode = 400;
    throw error;
  }

  // Create new course
  const course = await Course.create({
    title,
    description,
    instructor,
    duration,
    tags,
  });

  return course;
};

// GET ALL COURSES
export const getAllCourses = async (query) => {
  const { search, tag, page = 1, limit = 10 } = query;

  const pageNumber = Math.max(1, Number(page) || 1);
  const limitNumber = Math.min(50, Math.max(1, Number(limit) || 10));

  const filter = {};

  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { instructor: { $regex: search, $options: "i" } },
    ];
  }

  if (tag) {
    filter.tags = { $in: [tag] };
  }

  const [courses, total] = await Promise.all([
    Course.find(filter)
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * limitNumber)
      .limit(limitNumber),

    Course.countDocuments(filter),
  ]);

  return {
    courses,
    pagination: {
      total,
      page: pageNumber,
      limit: limitNumber,
      totalPages: Math.ceil(total / limitNumber),
    },
  };
};

// GET SINGLE COURSE
export const getCourseById = async (id) => {
  const course = await Course.findById(id);

  if (!course) {
    throw createError("Course not found", 404);
  }

  return course;
};

// UPDATE COURSE
export const updateCourse = async (id, data) => {
  const course = await Course.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (!course) {
    throw createError("Course not found", 404);
  }

  return course;
};

// DELETE COURSE
export const deleteCourse = async (id) => {
  const course = await Course.findById(id);

  if (!course) {
    throw createError("Course not found", 404);
  }

  const activeEnrollments = await Enrollment.countDocuments({
    courseId: id,
    status: "active",
  });

  if (activeEnrollments > 0) {
    throw createError("Cannot delete a course with active enrollments", 409);
  }

  await course.deleteOne();

  return true;
};
