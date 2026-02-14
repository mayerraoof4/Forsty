import { db } from '../config/database';

export interface Profile {
    id: number;
    user_id: number;
    bio?: string;
    title?: string;
    location?: string;
    website?: string;
    avatar_url?: string;
    created_at: string;
    updated_at: string;
}

export class ProfileModel {
    static async create(user_id: number): Promise<Profile> {
        const result = await new Promise<any>((resolve, reject) => {
            db.run(
                'INSERT INTO profiles (user_id) VALUES (?)',
                [user_id],
                function (err) {
                    if (err) reject(err);
                    else resolve({ lastID: this.lastID });
                }
            );
        });
        return (await this.findByUserId(user_id))!;
    }

    static async findByUserId(user_id: number): Promise<Profile | undefined> {
        return new Promise((resolve, reject) => {
            db.get('SELECT * FROM profiles WHERE user_id = ?', [user_id], (err, row) => {
                if (err) reject(err);
                else resolve(row as Profile | undefined);
            });
        });
    }

    static async update(
        user_id: number,
        bio?: string,
        title?: string,
        location?: string,
        website?: string,
        avatar_url?: string
    ): Promise<Profile | undefined> {
        await new Promise<void>((resolve, reject) => {
            db.run(
                `UPDATE profiles 
         SET bio = ?, title = ?, location = ?, website = ?, avatar_url = ?, updated_at = CURRENT_TIMESTAMP 
         WHERE user_id = ?`,
                [bio, title, location, website, avatar_url, user_id],
                (err) => {
                    if (err) reject(err);
                    else resolve();
                }
            );
        });
        return this.findByUserId(user_id);
    }

    static async getOrCreate(user_id: number): Promise<Profile> {
        const existing = await this.findByUserId(user_id);
        if (existing) return existing;
        return this.create(user_id);
    }
}
