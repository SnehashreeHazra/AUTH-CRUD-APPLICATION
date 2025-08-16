import express from "express";
import { getUserData } from "../controllers/userController.js";
import userAuth from "../middleware/userAuth.js";

const userRouter = express.Router();

// @route   GET /api/user/data
// @desc    Get authenticated user data
// @access  Private
userRouter.get("/data", userAuth, getUserData);

export default userRouter;
