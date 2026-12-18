
import express from "express";

import {
  addCourse,
  getCourses,
  getCourse,
  editCourse,
  removeCourse,
} from "../controllers/courseController.js";

import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getCourses);
router.get("/:id", getCourse);

// Admin routes
router.post("/", protect, allowRoles("admin"), addCourse);

router.put("/:id", protect, allowRoles("admin"), editCourse);

router.delete("/:id", protect, allowRoles("admin"), removeCourse);

export default router;
