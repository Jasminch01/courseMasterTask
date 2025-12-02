import { Request, Response } from "express";
import { userServices } from "../services/user.services";

const createUser = async (req: Request, res: Response) => {
  try {
    const newUser = req.body;
    const result = await userServices.createUserDB(newUser);
    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Failed to create user",
    });
  }
};

const userLogin = async (req: Request, res: Response) => {
  try {
    const userCrediential = req.body;
    const { user, token } = await userServices.userLogin(userCrediential);
    res.cookie("accessToken", token, {
      httpOnly: true,
      sameSite: "none",
      path: "/",
      secure: false,
    });

    res.status(200).json({
      success: true,
      message: "login success",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to login! please try again",
    });
  }
};

export const userController = {
  createUser,
  userLogin,
};
