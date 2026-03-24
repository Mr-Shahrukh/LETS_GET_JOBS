import React, { useEffect, useState } from "react";
import {getJobs} from "../services/api"
import "../css/JobCard.css";


const JobCard = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      const data = await getJobs("frontend developer");
      setJobs(data);
    };

    fetchJobs();
  }, []);

  return (
    <div className="jobs-disc">
      

      {jobs.map((job, index) => (
        <div key={index} className="job-card">
          <h3>{job.job_title}</h3>
          <p>{job.employer_name}</p>
          <p>{job.job_city}</p>
          <a href={job.job_apply_link} target="_blank">
            Apply
          </a>
        </div>
      ))}
    </div>
  );
};



export default JobCard;
