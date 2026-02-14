import { Router } from 'express';
import { ProfilesController } from '../controllers/profiles.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

// Get current user's profile (authenticated)
router.get('/me', authenticate, ProfilesController.getMyProfile);

// Update current user's profile (authenticated)
router.put('/me', authenticate, ProfilesController.updateMyProfile);

export default router;
