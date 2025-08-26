import express from 'express';
import multer from 'multer';
import Files from '../models/Files.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Configure multer for memory storage
const storage = multer.memoryStorage();

const upload = multer({ storage: storage });

const allowedMimeTypes = [
  'text/csv',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // xlsx
  'application/vnd.ms-excel' // xls
];

// Route to upload a file
router.post('/upload', authenticateToken, upload.single('file'), async (req, res) => {
  try {
    const userId = req.user.userId; // get userId from auth middleware
    if (!userId) {
      return res.status(400).json({ message: 'User ID is required' });
    }
    if (!req.file) {
      return res.status(400).json({ message: 'File is required' });
    }

    if (!allowedMimeTypes.includes(req.file.mimetype)) {
      return res.status(400).json({ message: 'Invalid file type. Only CSV and Excel files are allowed.' });
    }

    const fileData = new Files({
      user: userId,
      filename: req.file.originalname,
      fileData: req.file.buffer,
      filetype: req.file.mimetype,
      filesize: req.file.size
    });

    await fileData.save();

    res.status(201).json({ message: 'File uploaded successfully', file: fileData });
  } catch (error) {
    console.error('File upload error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
