import connectToDatabase from '../../lib/mongodb';
import User from '../../models/User';

export default async function handler(req, res) {
  try {
    await connectToDatabase();

    if (req.method === 'POST') {
      const { Name, email, Password } = req.body;

      if (!Name || !email || !Password) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(409).json({ message: 'User already exists' });
      }

      const newUser = await User.create({ Name, email, Password });
      return res.status(201).json(newUser);
    }

    return res.status(405).json({ message: 'Method not allowed' });
  } catch (error) {
    console.error('Function error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}
