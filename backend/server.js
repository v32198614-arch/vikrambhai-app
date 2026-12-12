
import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: 'AI Video Maker Backend is running!'
  });
});

app.post('/api/videos', async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({
        message: 'Please enter a video idea.'
      });
    }

    return res.status(501).json({
      message: 'AI video generation is not connected yet.'
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Server error.'
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`AI Video Maker Backend running on port ${PORT}`);
});
