
import {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} from "../services/courseService.js";

// CREATE
export const addCourse = async (req, res, next) => {
  try {
    const course = await createCourse(req.body);
    console.log(course);
    

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL
export const getCourses = async (req, res, next) => {
  try {
    const result = await getAllCourses(req.query);

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

// GET SINGLE
export const getCourse = async (req, res, next) => {
  try {
    const course = await getCourseById(req.params.id);

    res.status(200).json({
      success: true,
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE
export const editCourse = async (req, res, next) => {
  try {
    const course = await updateCourse(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE
export const removeCourse = async (req, res, next) => {
  try {
    await deleteCourse(req.params.id);

    res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
