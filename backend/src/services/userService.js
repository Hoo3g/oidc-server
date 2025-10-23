import bcrypt from 'bcrypt';
import { prisma } from '../config/database.js';
import AppError from '../core/AppError.js';

export async function createUser(email, password, name) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new AppError('Email already exists', 400);
  const hashed = await bcrypt.hash(password, 10);
  return prisma.user.create({ data: { email, password: hashed, name } });
}

export async function verifyUser(email, password) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password)))
    throw new AppError('Invalid credentials', 401);
  return user;
}

export async function updatePassword(userId, newPassword) {
  const hashed = await bcrypt.hash(newPassword, 10);
  return prisma.user.update({ where: { id: userId }, data: { password: hashed } });
}

export async function updateProfile(userId, name) {
  return prisma.user.update({ where: { id: userId }, data: { name } });
}
