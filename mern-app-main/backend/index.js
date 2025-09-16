import express from 'express';
import dotenv from 'dotenv';
import userRouter from './routers/user.routes.js';
import listingsRouter from './routers/listings.routes.js';
import { dbConnect } from './db.js';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';


dotenv.config();

const app = express();

app.use(cors({
    origin: '*'
}));

app.use(express.json());
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/public", express.static(path.join(__dirname, 'public')));




app.get("/", (req, res)=>{
    res.send("Welcome to Event Portal");
})


app.use("/users", userRouter);
app.use("/listing", listingsRouter);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    dbConnect().catch(err => {
        console.error('Failed to connect to the database', err);
        process.exit(1);
    });
});

