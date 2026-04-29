import express from 'express';import dotenv from 'dotenv';import helmet from 'helmet';import rateLimit from 'express-rate-limit';import cors from 'cors';import cookieParser from 'cookie-parser';import api from './routes/index.js';
dotenv.config();
const app=express();
app.use(helmet());
app.use(cors({origin:process.env.CLIENT_URL,credentials:true}));
app.use(rateLimit({windowMs:15*60*1000,max:250}));
app.use(express.json());app.use(cookieParser());
app.use('/api',api);
app.listen(process.env.PORT||5000,()=>console.log('Leapfrog API running'));
