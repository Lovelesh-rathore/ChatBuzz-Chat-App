import User from "../model/userModel.js";
import bcrypt from "bcrypt";
import { genAuthToken } from "../utils/auth.js";

export const register = async (req, res, next) => {
  try {
    const { userName, fullName, email, password } = req.body;

    // Validate input
    if (!userName || !fullName || !email || !password) {
      const error = new Error("All fields are required.");
      error.statusCode = 400;
      return next(error);
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      const error = new Error("User already exists with this email.");
      error.statusCode = 400;
      return next(error);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const profilePic = `https://placehold.co/600x400?text=${fullName
      .charAt(0)
      .toUpperCase()}`;

    const newUser = new User({
      userName,
      fullName,
      email,
      password: hashedPassword,
      profilePicture: profilePic,
      type: "normalUser",
      status: "Active",
      role: "User",
    });

    await newUser.save();
    console.log("New User Created:", newUser);
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.error("Error in register:", error);
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      const error = new Error("Email and password are required.");
      error.statusCode = 400;
      return next(error);
    }

    const user = await User.findOne({ email });
    if (!user) {
      const error = new Error("User not found.");
      error.statusCode = 404;
      return next(error);
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      const error = new Error("Invalid password.");
      error.statusCode = 401;
      return next(error);
    }

    res.status(200).json({
      message: "Login successful",
      data: user
    });
  } catch (error) {
    console.error("Error in login:", error);
    next(error);
  }
};

export const googleLogin = async (req, res, next) => {
  try {
    const { id, email, imageUrl, name } = req.body;
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      const profilePicUrl = imageUrl.split("=s96")[0] + "=s400-c";
      const hashGoogleID = await bcrypt.hash(id, 10);
      const user_name = email.split("@")[0];

      let newUser;

      try {
        newUser = await User.create({
          userName: user_name,
          fullName: name,
          email,
          profilePicture: profilePicUrl,
          googleId: hashGoogleID,
          type: "googleUser",
          status: "Active",
          role: "User",
        });
      } catch (error) {
        console.log("Error creating new user:", error);
        next(error);
      }

      await genAuthToken(newUser._id, res);
      res.status(201).json({
        message: "Google login successful",
        data: newUser
      });
    } else if (existingUser.type === "normalUser") {
      const hashGoogleID = await bcrypt.hash(id, 10);
      const updatedUser = await User.findByIdAndUpdate(
        existingUser._id,
        {
          googleId: hashGoogleID,
          type: "googleUser",
        },
        { new: true }
      );

      await genAuthToken(updatedUser._id, res);
      res
        .status(200)
        .json({ message: "Google login successful", data: updatedUser });
    } else {
      const isMatch = await bcrypt.compare(id, existingUser.googleId);
      if (!isMatch) {
        const error = new Error("Google ID does not match.");
        error.statusCode = 401;
        return next(error);
      }
      await genAuthToken(existingUser._id, res);
      res
        .status(200)
        .json({ message: "Google login successful", data: existingUser });
    }
  } catch (error) {
    next(error);
  }
};
