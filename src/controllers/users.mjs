import { randomUUID } from 'crypto';
import bcrypt from 'bcryptjs';
import {
    users,
    findUserByEmail,
    findUserById,
    addUser
} from '../data/users.store.mjs';


const getUsersHandler = (req, res) => {
    res.render('pug/users', { title: 'Users', users });
};

const postUsersHandler = (req, res) => {
    res.status(201).send('Post users route');
};

const getUserByIdHandler = (req, res) => {
    const user = findUserById(req.params.userId);
    if (!user) {
        return res.status(404).send('User not found');
    }

    res.render('pug/user-details', {
        title: 'User details',
        user
    });
};

const putUserByIdHandler = (req, res) => {
    res.status(200).send(`Put user by Id route: ${req.params.userId}`);
};


const deleteUserByIdHandler = (req, res) => {
    res.status(204).send();
};

const signUp = async (req, res) => {
    const { email, password, name, phone } = req.body;

    const existingUser = findUserByEmail(email);
    if (existingUser) {
        return res.status(400).json({ error: 'Email already exists' });
    }

    const hash = await bcrypt.hash(password, 10);

    addUser({
        id: randomUUID(),
        name,
        email,
        phone,
        password: hash
    });

    res.redirect('/users');
};


const logout = (req, res, next) => {
    req.logout(err => {
        if (err) {
            return next(err);
        }

        req.session.destroy(() => {
            res.clearCookie('connect.sid');
            res.redirect('/users');
        });
    });
};



export {
    getUsersHandler,
    postUsersHandler,
    getUserByIdHandler,
    putUserByIdHandler,
    deleteUserByIdHandler,
    signUp,
  logout
};