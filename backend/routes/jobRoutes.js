const express = require("express");
const router = express.Router();

const { createJob, getJobs } = require("../controllers/jobController");

const verifyToken = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");

// Only alumni can post jobs
router.post("/", verifyToken, checkRole("alumni"), createJob);

// Anyone can view jobs
router.get("/", getJobs);

module.exports = router;