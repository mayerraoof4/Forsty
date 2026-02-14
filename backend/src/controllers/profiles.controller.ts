import { Response } from 'express';
import { ProfileModel } from '../models/profile.model';
import { UserModel } from '../models/user.model';
import { AuthRequest } from '../types';

export class ProfilesController {
    /**
     * Get current user's profile
     * GET /api/profiles/me
     */
    static async getMyProfile(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Authentication required' });
            }

            const profile = await ProfileModel.getOrCreate(req.user.id);
            const user = await UserModel.findById(req.user.id);

            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }

            res.json({
                profile: {
                    ...profile,
                    user: {
                        id: user.id,
                        email: user.email,
                        full_name: user.full_name,
                        role: user.role
                    }
                }
            });
        } catch (error) {
            console.error('Get profile error:', error);
            res.status(500).json({ error: 'Failed to fetch profile' });
        }
    }

    /**
     * Update current user's profile
     * PUT /api/profiles/me
     */
    static async updateMyProfile(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ error: 'Authentication required' });
            }

            const { bio, title, location, website, avatar_url } = req.body;

            // Ensure profile exists
            await ProfileModel.getOrCreate(req.user.id);

            const profile = await ProfileModel.update(
                req.user.id,
                bio,
                title,
                location,
                website,
                avatar_url
            );

            res.json({
                message: 'Profile updated successfully',
                profile
            });
        } catch (error) {
            console.error('Update profile error:', error);
            res.status(500).json({ error: 'Failed to update profile' });
        }
    }
}
