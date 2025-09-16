import express from 'express';
import {
    registerUser,
    displayUsers,
    retriveUser,
    retriveUserbysic,
    retriveUserByEmail,
    retriveUserByMobile,
    updateUser,
    deleteUser,
    loginUser
} from "../controllers/user.controller.js";
import protect from '../middlewares/auth.middlewares.js';

const userRouter = express.Router();

userRouter.post('/add', registerUser);
userRouter.post('/login', loginUser);
userRouter.get('/show', displayUsers);
userRouter.get('/show/:id', retriveUser);
userRouter.get('/show/email/:email', retriveUserByEmail);
userRouter.get('/show/mobile/:mobile', retriveUserByMobile);
userRouter.get('/show/sic/:sic', retriveUserbysic);

userRouter.put('/update/:id', protect, updateUser);
userRouter.delete('/delete/:id', protect, deleteUser);

userRouter.get('/', (req, res) => {
    res.status(200).json("Everything is FINE");
});

export default userRouter;
