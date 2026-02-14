import { db } from '../config/database';

export interface Company {
    id: number;
    name: string;
    description: string;
    logo_url?: string;
    website?: string;
    location?: string;
    industry?: string;
    created_at: string;
}

export class CompanyModel {
    static async create(
        name: string,
        description: string,
        logo_url?: string,
        website?: string,
        location?: string,
        industry?: string
    ): Promise<Company> {
        const result = await new Promise<any>((resolve, reject) => {
            db.run(
                'INSERT INTO companies (name, description, logo_url, website, location, industry) VALUES (?, ?, ?, ?, ?, ?)',
                [name, description, logo_url, website, location, industry],
                function (err) {
                    if (err) reject(err);
                    else resolve({ lastID: this.lastID });
                }
            );
        });
        return (await this.findById(result.lastID))!;
    }

    static async findById(id: number): Promise<Company | undefined> {
        return new Promise((resolve, reject) => {
            db.get('SELECT * FROM companies WHERE id = ?', [id], (err, row) => {
                if (err) reject(err);
                else resolve(row as Company | undefined);
            });
        });
    }

    static async getAll(): Promise<Company[]> {
        return new Promise((resolve, reject) => {
            db.all('SELECT * FROM companies ORDER BY name ASC', [], (err, rows) => {
                if (err) reject(err);
                else resolve(rows as Company[]);
            });
        });
    }
}
