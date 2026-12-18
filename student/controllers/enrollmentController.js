
import {
  enrollCourse,
  getMyEnrollments,
  cancelEnrollment,
} from "../services/enrollmentService.js";

// ENROLL
export const enroll = async (req, res, next) => {
  try {
    const enrollment = await enrollCourse(
      req.user._id,
      req.body.courseId
    );

    res.status(201).json({
      success: true,
      message: "Course enrollment successful",
      data: enrollment,
    });
  } catch (error) {
    next(error);
  }
};

// MY ENROLLMENTS
export const getMyCourses = async (req, res, next) => {
  try {
    const enrollments = await getMyEnrollments(req.user._id);

    res.status(200).json({
      success: true,
      count: enrollments.length,
      data: enrollments,
    });
  } catch (error) {
    next(error);
  }
};

// CANCEL
export const cancelMyEnrollment = async (req, res, next) => {
  try {
    const enrollment = await cancelEnrollment(
      req.params.id,
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Enrollment cancelled successfully",
      data: enrollment,
    });
  } catch (error) {
    next(error);
  }
};
