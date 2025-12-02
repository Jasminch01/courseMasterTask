"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = void 0;
const user_services_1 = require("../services/user.services");
const createUser = async (req, res) => {
    try {
        const newUser = req.body;
        const result = await user_services_1.userServices.createUserDB(newUser);
        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: result,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : "Failed to create user",
        });
    }
};
const userLogin = async (req, res) => {
    try {
        const userCrediential = req.body;
        const { user, token } = await user_services_1.userServices.userLogin(userCrediential);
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
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Failed to login! please try again",
        });
    }
};
exports.userController = {
    createUser,
    userLogin,
};
