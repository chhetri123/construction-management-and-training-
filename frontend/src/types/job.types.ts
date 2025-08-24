export interface Job {
  _id: string;
  title: string;
  description: string;
  work_field: string;
  job_requirements: string;
  salary_range: string;
  type: string;
  urgent: boolean;
  status: string;
}

export interface ApplyJob {
  full_name: string;
  email: string;
  phone: string;
  job: string;
  cv: File | string;
}
export interface JobsResponse {
  data: {
    jobs: Job[];
  };
  message: string;
  status: string;
}

export interface JobResponse {
  data: {
    job: Job;
  };
  message: string;
  status: string;
}
