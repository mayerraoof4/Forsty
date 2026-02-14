import client from './client';

export const getMyProfile = async () => {
    const response = await client.get('/profiles/me');
    return response.data;
};

export const updateMyProfile = async (profileData: {
    bio?: string;
    title?: string;
    location?: string;
    website?: string;
    avatar_url?: string;
}) => {
    const response = await client.put('/profiles/me', profileData);
    return response.data;
};
