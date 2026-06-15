const express = require("express");
const router = express.Router();

const {
  createJob,
  getJobs,
  deleteJob,
  updateJob
} = require("../controllers/jobController");

const verifyToken = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");

// CREATE JOB (alumni only)
router.post("/", verifyToken, checkRole("alumni"), createJob);

// GET ALL JOBS
router.get("/", verifyToken, getJobs);

// DELETE JOB
router.delete("/:id", verifyToken, deleteJob);

// UPDATE JOB
router.put("/:id", verifyToken, updateJob);

module.exports = router;