import { Request, Response } from 'express';
import { User } from '../models/user.model';
import bcrypt from 'bcryptjs';

export async function getUsers(req: Request, res: Response) {
  const users = await User.find({}, { password: 0 });
  const safeUsers = users.map((u) => ({
    id: u._id,
    name: u.name,
    email: u.email,
  }));
  res.json(safeUsers);
}

export async function getUserById(req: Request, res: Response) {
  const userId = req.params['id'];
    const user = await User.findById(userId, { password: 0 });
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
   return res.status(200).json({
        id: user._id,
        name: user.name,
        email: user.email,
    });
}

export async function createUser(req: Request, res: Response): Promise<Response> {
  if (!req.body) {
    return res.status(400).json({ message: 'Request body missing' });
  }

  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({ message: 'User already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  return res.status(201).json({
    id: user._id,
    name: user.name,
    email: user.email,
  });
}
