import { Router } from 'express';
import ensureAuthenticated from '../middlewares/middlwares.mjs';

const router = Router();

router.get('/', ensureAuthenticated, (req, res) => {
  res.send(`Protected route. Hello, ${req.user.email}`);
});

export default router;
