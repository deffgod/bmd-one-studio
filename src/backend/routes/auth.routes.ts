import { Router } from 'express';
import {
  registerController,
  loginController,
  refreshController,
  getProfileController,
  updateProfileController,
  changePasswordController,
} from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validation.js';
import {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
  updateProfileSchema,
  changePasswordSchema,
} from '../../lib/validation/schemas.js';

const router = Router();

router.post('/register', validateBody(registerSchema), registerController);
router.post('/login', validateBody(loginSchema), loginController);
router.post('/refresh', validateBody(refreshTokenSchema), refreshController);
router.get('/profile', requireAuth, getProfileController);
router.put('/profile', requireAuth, validateBody(updateProfileSchema), updateProfileController);
router.put('/password', requireAuth, validateBody(changePasswordSchema), changePasswordController);

export default router;
