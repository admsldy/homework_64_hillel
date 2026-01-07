import { Router } from 'express';
import {
    getBooksHandler,
    postBooksHandler,
    getBookByIdHandler,
    putBookByIdHandler,
    deleteBookByIdHandler
} from '../controllers/books.mjs';
import {
    bookAccess,
} from '../middlewares/middlwares.mjs';


const router = Router();
router
    .route('/')
    .get(getBooksHandler)
    .post(bookAccess, postBooksHandler);

router
  .route('/:bookId')
  .get(getBookByIdHandler)
  .put(bookAccess, putBookByIdHandler)
  .delete(bookAccess, deleteBookByIdHandler);

export default router;
