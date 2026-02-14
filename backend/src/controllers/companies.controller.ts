import { Request, Response } from 'express';
import { CompanyModel } from '../models/company.model';

export class CompaniesController {
    static async getAll(req: Request, res: Response) {
        try {
            const companies = await CompanyModel.getAll();
            res.json({ companies });
        } catch (error) {
            console.error('Get companies error:', error);
            res.status(500).json({ error: 'Failed to fetch companies' });
        }
    }

    static async create(req: Request, res: Response) {
        try {
            const { name, description, logo_url, website, location, industry } = req.body;

            if (!name) {
                return res.status(400).json({ error: 'Company name is required' });
            }

            const company = await CompanyModel.create(name, description, logo_url, website, location, industry);
            res.status(201).json({ company });
        } catch (error) {
            console.error('Create company error:', error);
            res.status(500).json({ error: 'Failed to create company' });
        }
    }
}
