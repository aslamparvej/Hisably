import User from "../models/User.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { sendEmail } from "../utils/sendEmail.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generateToken.js";

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // Hased passsord
    const hashedPassword = await hashPassword(password);

    if (role === "super_admin" || role == "developer_admin") {
      return res.status(500).json({
        success: false,
        message: "Don't have permission to create user.",
      });
    }

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "owner",
      createdBy: req.user?._id ?? null,
    });

    // Sending email to user for user creation confirmation with pasword, username and login link
    await sendEmail({
      to: user.email,
      subject: "User Registration Confirmation",
      html: `
        <p>Hello ${user.name},</p>
        <p>Your account has been created successfully.</p>
        <p>Please use the following credentials to log in:</p>
        <ul>
          <li>Username: ${user.email}</li>
          <li>Password: ${req.body.password}</li>
        </ul>
        <p><a href="http://localhost:3000/login">Click here to login</a></p>
      `,
    });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
    console.log("Error occurred while registering user:", error);
  }
};
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // check user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // If user is inactive
    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Account is inactive. Please contact admin.",
      });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    const userData = user.toObject();
    delete userData.password;

    res.json({
      success: true,
      message: "Login successful",
      data: {
        accessToken,
        refreshToken,
        user: userData,
      },
    });
  } catch (error) {
    console.error("Error occurred while login user:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
