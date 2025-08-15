import mongoose from 'mongoose';

const uri = process.env.MONGO_URI;

if (!mongoose.connection.readyState) {
  await mongoose.connect(uri);
}

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      // Example: create a dummy user
      res.status(200).json({ message: 'User created!' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
