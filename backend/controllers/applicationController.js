const Application = require("../models/application");


// Apply for a Job (Student)
exports.applyJob = async (req, res) => {

  try {

    const { jobId, student } = req.body;

    if (!jobId || !student) {
      return res.status(400).json({
        message: "Job ID and Student ID are required"
      });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      student: student
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "You already applied for this job"
      });
    }

    const newApplication = new Application({
      job: jobId,
      student: student,
      status: "applied"
    });

    await newApplication.save();

    res.status(201).json({
      message: "Job applied successfully",
      application: newApplication
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Server error"
    });

  }

};



// Get All Applications (Admin)
exports.getApplications = async (req, res) => {

  try {

    const applications = await Application
      .find()
      .populate("student", "name email")
      .populate("job", "title company location");

    res.json(applications);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Server error"
    });

  }

};