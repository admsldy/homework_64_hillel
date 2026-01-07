import {Router} from 'express';
import {
    getUsersHandler,
    postUsersHandler,
    getUserByIdHandler,
    putUserByIdHandler,
    deleteUserByIdHandler,
    signUp,
    logout
} from '../controllers/users.mjs';
import passport from '../config/passport.mjs';
import {
    validateUserInput
} from '../middlewares/middlwares.mjs';

const router = Router();

router
  .route('/sign-up')
  .post(signUp)

router.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user) => {
    if (err) {
      return next(err);
    }

    if (!user) {
      return res.status(401).send('Invalid credentials');
    }

    req.login(user, (err) => {
      if (err) {
        return next(err);
      }

      return res.redirect('/users');
    });
  })(req, res, next);
});

router
  .route('/logout')
  .get(logout);

router
    .route('/')
    .get(getUsersHandler)
    .post(validateUserInput, postUsersHandler);

router
    .route('/:userId')
    .get(getUserByIdHandler)
    .put(validateUserInput, putUserByIdHandler)
    .delete(deleteUserByIdHandler);


export default router;