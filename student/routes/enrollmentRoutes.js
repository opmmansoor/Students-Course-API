
import express from "express";

import {
  enroll,
  getMyCourses,
  cancelMyEnrollment,
} from "../controllers/enrollmentController.js";

import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(protect, allowRoles("student"));

router.post("/", enroll);

router.get("/my", getMyCourses);

router.patch("/:id/cancel", cancelMyEnrollment);

export default router;
