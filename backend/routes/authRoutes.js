
const express = require("express");
const router = express.Router();

const User = require("../models/User");

// Registration API
router.post("/register", async (req, res) => {

  try {

    const { name, email, password } = req.body;

    // Check empty fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required!"
      });
    }

    // Check password length
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must contain at least 6 characters!"
      });
    }

    // Check existing user
    const existingUser = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered!"
      });
    }

    // Create new user
    const newUser = new User({
      name,
      email,
      password
    });

    await newUser.save();

    res.status(201).json({
      message: "Registration successful!"
    });

  } catch (error) {

    console.error("Registration error:", error);

    res.status(500).json({
      message: "Registration failed!"
    });

  }

});

// Login API
router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    // Check empty fields
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required!"
      });
    }

    // Find user in MongoDB
    const user = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password!"
      });
    }

    // Compare password
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password!"
      });
    }

    // Generate JWT token
    const token = require("jsonwebtoken").sign(
      {
        userId: user._id
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d"
      }
    );

    // Send response
    res.status(200).json({

      message: "Login successful!",

      token: token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }

    });

  } catch (error) {

    console.error("Login error:", error);

    res.status(500).json({
      message: "Login failed!"
    });

  }

});


module.exports = router;

