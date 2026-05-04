const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { Groq } = require('groq-sdk');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5005;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Groq API Client
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Endpoint to explain legal terms
app.post('/api/explain', async (req, res) => {
  try {
    const { text, isSimpleMode } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Legal text is required' });
    }

    let prompt = `Explain the following legal text in simple English.
- Keep it easy to understand for a beginner
- Provide a short explanation
- Provide a real-life example
- If possible, give a one-line summary

Legal Text:
${text}`;

    if (isSimpleMode) {
      prompt = `Explain the following legal text as if I am 10 years old. Use extremely simple words, a fun tone, and a relatable analogy for a child.
      
Legal Text:
${text}`;
    }

    // Call Groq API
    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.1-8b-instant', // updated to current model
      temperature: 0.5,
    });

    const explanation = chatCompletion.choices[0]?.message?.content;

    res.json({ explanation });
  } catch (error) {
    console.error('Error with Groq API:', error);
    res.status(500).json({ error: 'Failed to generate explanation. Check your API key or try again later.' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
