import express from 'express';
import User from '../models/user.model.js';
import { generateToken } from '../utils/generateToken.js';
const router = express.Router();

router.post('/signup', async(req, res) => {
  try{
    const { name, email, password } = req.body
    const userExists = await User.findOne({ email })

  if (userExists) {
    res.status(400)
    throw new Error('User already exists')
  }

  const user = await User.create({
    name,
    email,
    password
  })

  const token = generateToken(user._id)

  res.status(201).json({
    success : true , 
    messege : 'User created successfully',
    data : {
      token , 
      user :{
        _id: user._id,
        name: user.name,
        email: user.email,
      }
    }
  })
  }catch(error){
    res.status(500).json({
      success : false , 
      messege : error.message
    })
  }

  
  
})

router.post('/login', async (req, res) => { 
  const { name, email, password } = req.body
  const userExists = await User.findOne({ email }).select('+password');

  if (!userExists) {
    res.status(400);
    throw new Error('User does not exist');
  }

  const isPasswordCorrect = await userExists.comparePassword(password);

  if (!isPasswordCorrect) {
    res.status(400);
    throw new Error('Invalid password');
  }

  res.status(200).json({ message: 'Login successful' });
})

export default router