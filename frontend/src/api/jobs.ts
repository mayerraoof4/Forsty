import client from './client';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  description: string;
  requirements: string[]; // or string
  salary?: string;
  postedAt?: string;
}

export const getJobs = async () => {
  const response = await client.get('/jobs');
  return response.data;
};

export const getJobById = async (id: string) => {
  const response = await client.get(`/jobs/${id}`);
  return response.data;
};

export const applyToJob = async (_id: string, formData: FormData) => {
  const response = await client.post('/applications', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const getMyApplications = async () => {
  const response = await client.get('/applications/my-applications');
  return response.data;
};
