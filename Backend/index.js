import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.js';
import filesRoutes from './routes/files.js';
import contactRoutes from './routes/contact.js';
import adminRoutes from './routes/admin.js';

const app = express();

dotenv.config();

process.env.JWT_SECRET = process.env.JWT_SECRET || 'defaultsecret';

app.use(cors({
  origin: 'http://localhost:5173', // adjust to your frontend origin
  credentials: true
}));
app.use(cookieParser());
app.use(express.json());

const PORT = process.env.PORT || 4001;

const mongoUri = process.env.mongo_uri;

try {
  mongoose.connect(mongoUri);
  console.log("Connected to MongoDB");
} catch (error) {
  console.error("Error connecting to MongoDB:", error);
}

app.use('/', authRoutes);
app.use('/files', filesRoutes);
app.use('/', contactRoutes);
app.use('/', adminRoutes);

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})
