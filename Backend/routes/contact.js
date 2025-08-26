import express from 'express';
import Contact from '../models/contact.js';

const router = express.Router();

// POST /contact - Submit contact form
router.post('/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({ 
        error: 'All fields (name, email, message) are required' 
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        error: 'Please provide a valid email address' 
      });
    }

    // Create new contact entry
    const newContact = new Contact({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim()
    });

    // Save to database
    await newContact.save();

    res.status(201).json({
      message: 'Contact form submitted successfully',
      contact: {
        id: newContact._id,
        name: newContact.name,
        email: newContact.email,
        message: newContact.message,
        createdAt: newContact.createdAt
      }
    });

  } catch (error) {
    console.error('Error submitting contact form:', error);
    res.status(500).json({ 
      error: 'An error occurred while submitting the contact form' 
    });
  }
});

// GET /contact - Get all contact submissions (for admin purposes)
router.get('/contact', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ 
      error: 'An error occurred while fetching contact submissions' 
    });
  }
});

export default router;
