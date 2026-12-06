import dotenv from 'dotenv';dotenv.config();
import mongoose from 'mongoose';import bcrypt from 'bcryptjs';
import User from './src/models/User.js';import Course from './src/models/Course.js';
await mongoose.connect(process.env.MONGO_URI);
const email='admin@edunexus.local';
let admin=await User.findOne({email});
if(!admin)admin=await User.create({name:'EduNexus Admin',email,passwordHash:await bcrypt.hash('Admin12345!',12),role:'admin'});
let instructor=await User.findOne({email:'instructor@edunexus.local'});
if(!instructor)instructor=await User.create({name:'Demo Instructor',email:'instructor@edunexus.local',passwordHash:await bcrypt.hash('Instructor123!',12),role:'instructor'});
const exists=await Course.countDocuments();
if(!exists)await Course.create([
 {title:'Modern JavaScript Foundations',description:'Build a strong foundation in modern JavaScript, from core syntax to asynchronous programming and practical browser projects.',category:'Development',level:'Beginner',instructorId:instructor._id,status:'published',thumbnail:'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900'},
 {title:'Data Thinking for Everyone',description:'Learn how to ask better questions, understand datasets and communicate insights with clarity.',category:'Data Science',level:'Beginner',instructorId:instructor._id,status:'published',thumbnail:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900'}
]);
console.log('Seed complete. Admin: admin@edunexus.local / Admin12345!');await mongoose.disconnect();
