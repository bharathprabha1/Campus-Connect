const Job = require("../models/job");

// CREATE JOB
exports.createJob = async (req, res) => {
  try {
    const { title, company, description, location, type, salary } = req.body;

    const newJob = new Job({
      title,
      company,
      description,
      location,
      type,
      salary,
      postedBy: req.user.id,
      status: "pending"
    });

    await newJob.save();

    res.status(201).json({
      message: "Job posted successfully",
      job: newJob
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


// GET JOBS
exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find();
    res.json(jobs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


// DELETE JOB
exports.deleteJob = async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: "Job deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


// UPDATE JOB
exports.updateJob = async (req, res) => {
  try {
    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedJob);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};