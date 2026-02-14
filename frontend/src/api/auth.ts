import client from './client';


export const loginUser = async (credentials: any) => {
  const response = await client.post('/auth/login', credentials);
  return response.data;
};

export const registerUser = async (userData: any) => {
  const response = await client.post('/auth/register', userData);
  return response.data;
};

export const getMe = async () => {
  const response = await client.get('/auth/me'); // Assuming endpoint exists
  return response.data;
};
