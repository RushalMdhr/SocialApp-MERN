import asyncHandler from "../middlewares/asyncHandler.js";
import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const register = asyncHandler(async (req, res) => {
  try {
    const { username, password } = req.body;

    // 1. Input validation
    if (!username || !password) {
      return res.status(400).json({ error: "Username and password required" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ error: "Password must be at least 6 characters" });
    }

    // 2. Check if user exists
    const exist = await User.findOne({ username });
    if (exist) {
      return res.status(400).json({ error: "User already exists" });
    }

    // 3. Hash password (FIXED: create new variable)
    const hashedPassword = await bcrypt.hash(password, 12);

    // 4. Create user
    const user = new User({
      username: username.trim(), // Clean input
      password: hashedPassword,
    });

    await user.save();

    // 5. Don't send password back
    res.status(201).json({
      message: "User registered successfully",
      user: { id: user._id, username: user.username },
    });
  } catch (error) {
    // 6. Don't expose database errors
    console.error("Registration error:", error);
    res.status(500).json({ error: "Registration failed" });
  }
});

const login = asyncHandler(async (req, res) => {
  try {
    const { username, password } = req.body;

    // 1. Input validation
    if (!username || !password) {
      return res.status(400).json({ error: "Username and password required" });
    }

    // 2. Find user
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" }); // Don't say "user not found"
    }

    // 3. CORRECT: Compare password with stored hash
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    //create token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    //set cookies
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // 4. Login successful
    res.json({
      message: "Login successful",
      user: { id: user._id, username: user.username },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Login failed" });
  }
});

const logout = asyncHandler(async(req, res) => {
  console.log('loggin out...')
  res.clearCookie('token'); // Remove auth cookie
  res.json({ message: 'Logged out successfully' });
});

const getuser = asyncHandler(async(req, res) => {
  console.log("working user r : ",req.user)
  res.send({user : req.user});
});


export { login, register, getuser, logout };
