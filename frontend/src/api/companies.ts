import client from './client';

export interface Company {
    id: number;
    name: string;
    description: string;
    logo_url?: string;
    website?: string;
    location?: string;
    industry?: string;
}

export const getCompanies = async () => {
    const response = await client.get('/companies');
    return response.data;
};

export const createCompany = async (data: Omit<Company, 'id'>) => {
    const response = await client.post('/companies', data);
    return response.data;
};
