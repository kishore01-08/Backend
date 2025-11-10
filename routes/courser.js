import express from "express";
import {
  getCourses,
  getCourseIntro,
  getCourseProjects,
} from "../controllers/coursec.js";

const router = express.Router();

router.get("/courses", getCourses);
router.get("/course/intro/:courseName", getCourseIntro);
router.get("/course/projects/:courseName", getCourseProjects);

export default router;
