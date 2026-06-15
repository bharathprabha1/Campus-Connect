import React, { useState, useEffect } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { Search, MapPin, CheckCircle } from "lucide-react";
import {
  PageHeader,
  Modal,
  Button,
  JobCard,
  LoadingSpinner,
  Pagination,
} from "../../components/common";
import "./StudentJobs.css";

export default function StudentJobs() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationSearch, setLocationSearch] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [confirmingJob, setConfirmingJob] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const itemsPerPage = 12;

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // Fetch jobs from backend
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/jobs");
        const data = await res.json();
        setJobs(data);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Filter jobs
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesLocation = job.location
      ?.toLowerCase()
      .includes(locationSearch.toLowerCase());

    return matchesSearch && matchesLocation;
  });

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const hasApplied = (jobId) => {
    return applications.some((app) => app.job === jobId);
  };

  const handleApply = (job) => {
    setConfirmingJob(job);
  };

  // Apply job
  const confirmApply = async () => {
    if (!confirmingJob) return;

    try {
      const response = await fetch(
        "http://localhost:5000/api/applications",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify({
            jobId: confirmingJob._id,
            student: user.id || user._id,
          }),
        }
      );

      const data = await response.json();

      if (data.application) {
        setApplications([...applications, data.application]);

        setToastMessage(
          `Successfully applied to ${confirmingJob.title} at ${confirmingJob.company}`
        );

        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Application error:", error);
      alert("Server error");
    }

    setConfirmingJob(null);
  };

  return (
    <DashboardLayout role="student">
      {showToast && (
        <div className="toast-notification">
          <CheckCircle size={20} />
          {toastMessage}
        </div>
      )}

      <PageHeader
        title="Job Opportunities"
        subtitle="Find your next role from top companies."
      />

      {/* Search */}
      <div className="search-section">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search jobs..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="search-box">
          <MapPin size={20} />
          <input
            type="text"
            placeholder="Location"
            value={locationSearch}
            onChange={(e) => {
              setLocationSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {/* Job List */}
      <div className="jobs-content">
        {isLoading ? (
          <LoadingSpinner size="large" />
        ) : (
          <>
            <div className="jobs-grid">
              {currentJobs.length === 0 ? (
                <p>No jobs found</p>
              ) : (
                currentJobs.map((job) => {
                  const formattedJob = {
                    ...job,
                    id: job._id,
                    logo: job.logo || "https://via.placeholder.com/80",
                    tags: job.tags || [],
                    type: job.type || "Full-time",
                    level: job.level || "Entry Level",
                    salary: job.salary || "Not specified",
                  };

                  return (
                    <JobCard
                      key={job._id}
                      job={formattedJob}
                      onSelect={setSelectedJob}
                      onApply={handleApply}
                      hasApplied={hasApplied(job._id)}
                    />
                  );
                })
              )}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={paginate}
            />
          </>
        )}
      </div>

      {/* Confirm Apply Modal */}
      <Modal
        isOpen={!!confirmingJob}
        onClose={() => setConfirmingJob(null)}
        title="Confirm Application"
        footer={
          <div>
            <Button variant="outline" onClick={() => setConfirmingJob(null)}>
              Cancel
            </Button>
            <Button onClick={confirmApply}>Confirm Apply</Button>
          </div>
        }
      >
        {confirmingJob && (
          <p>
            Apply for <strong>{confirmingJob.title}</strong> at{" "}
            <strong>{confirmingJob.company}</strong>?
          </p>
        )}
      </Modal>
    </DashboardLayout>
  );
}