import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Candidate from './models/Candidate.js';

dotenv.config();
const MONGODB_URI = process.env.MONGODB_URI;

async function run() {
  await connectDB(MONGODB_URI);

  await Candidate.deleteMany({});

  await Candidate.insertMany([
    {
      fullName: 'Abhishek Anil',
      email: 'nothing@nothing.com',
      phone: '9999999999',
      gender: 'Male',
      dob: new Date('1994-05-24'),
      department: 'AIDS',
      position: 'IT Engineer',
      interviewDate: new Date('2025-05-22'),
      status: 'accepted',
      overview: 'An experienced IT engineer specialized in AI systems.'
    },
    {
      fullName: 'Candidate Two',
      email: 'two@example.com',
      phone: '8888888888',
      gender: 'Male',
      department: 'CSE',
      position: 'Software Developer',
      interviewDate: new Date('2025-06-15'),
      status: 'pending',
      overview: 'Passionate developer skilled in MERN stack.'
    }
  ]);

  console.log('✅ Seeded candidates');
  process.exit(0);
}

run();
