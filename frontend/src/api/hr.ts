import client from './client';

export const getHRStats = async () => {
  const response = await client.get('/hr/stats');
  return response.data;
};

export const getAllApplications = async (filters?: { status?: string; job_id?: number }) => {
  const response = await client.get('/hr/applications', { params: filters });
  return response.data;
};

export const getApplicationDetails = async (id: number) => {
  const response = await client.get(`/hr/applications/${id}`);
  return response.data;
};

export const updateApplicationStatus = async (id: number, status: string) => {
  const response = await client.put(`/hr/applications/${id}/status`, { status });
  return response.data;
};
