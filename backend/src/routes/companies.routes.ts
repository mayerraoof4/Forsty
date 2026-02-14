import { Router } from 'express';
import { CompaniesController } from '../controllers/companies.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/', CompaniesController.getAll);
router.post('/', authenticate, CompaniesController.create);

export default router;
