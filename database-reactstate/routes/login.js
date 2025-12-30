const middle1 = require('../middlewares/validation');
const express = require('express');
const pool = require('../database/db');
const jwt = require('jsonwebtoken')
const dotenv = require("dotenv")

dotenv.config()

const router = express.Router();

const screate_key = process.env.SCREATE_KEY

router.post('/',async (req, res) => {
  try {
    const { email, password } = req.body;
    const claims = {
        email,
        password
    }
    const token = jwt.sign(claims,screate_key,{
      expiresIn:"20s"
    })
    res.status(201).json({token})
    

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
