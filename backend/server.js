import dotenv from 'dotenv';

import express from 'express';

import useroute from './routes/users.js';
import cors from 'cors';
import mariadb from 'mariadb';
import db from './db/db.js';

const app=express();

dotenv.config();
app.use(express.json());
app.use(cors({
    origin:"http://localhost:3000",
    credentials:true
}))

app.use('/api/users',useroute);


    app.listen(process.env.PORT,() => {
        console.log('listening on port',process.env.PORT)
    })




