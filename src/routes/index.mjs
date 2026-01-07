import { Router } from "express";
import rootRouter from './root.mjs';
import usersRouter from './users.mjs';
import booksRouter from './books.mjs';
import protectedRouter from './protected.mjs';

const router = Router();

router.use('/protected', protectedRouter);
router.use('/users', usersRouter);
router.use('/books', booksRouter);
router.use('/', rootRouter);

export default router