
import Enrollment from "../models/entrollment.js";
import Course from "../models/course.js";

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// ENROLL IN COURSE
export const enrollCourse = async (userId, courseId) => {
  const course = await Course.findById(courseId);

  if (!course) {
    throw createError("Course not found", 404);
  }

  const existing = await Enrollment.findOne({
    userId,
    courseId,
  });

  if (existing && existing.status === "active") {
    throw createError(
      "You are already enrolled in this course",
      409
    );
  }

  // Reactivate a previously cancelled enrollment
  if (existing) {
    existing.status = "active";
    existing.enrolledAt = new Date();

    await existing.save();

    return existing;
  }

  const enrollment = await Enrollment.create({
    userId,
    courseId,
  });

  return enrollment;
};

// GET MY ENROLLMENTS
export const getMyEnrollments = async (userId) => {
  const enrollments = await Enrollment.find({ userId })
    .populate("courseId", "title description instructor duration tags")
    .sort({ enrolledAt: -1 });

  return enrollments;
};

// CANCEL ENROLLMENT
export const cancelEnrollment = async (id, userId) => {
  const enrollment = await Enrollment.findOne({
    _id: id,
    userId,
  });

  if (!enrollment) {
    throw createError("Enrollment not found", 404);
  }

  if (enrollment.status === "cancelled") {
    throw createError("Enrollment already cancelled", 409);
  }

  enrollment.status = "cancelled";

  await enrollment.save();

  return enrollment;
};
