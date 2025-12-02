"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userServices = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const console_1 = require("console");
const user_model_1 = __importDefault(require("../models/user.model"));
const createToken_1 = require("../utils/createToken");
const config_1 = __importDefault(require("../config"));
const createUserDB = async (payload) => {
    const existUser = await user_model_1.default.findOne({ email: payload.email });
    if (!existUser) {
        const newUser = user_model_1.default.create(payload);
        return newUser;
    }
    return existUser;
};
const userLogin = async (payload) => {
    const email = payload.email;
    const password = payload.password;
    const isUserExist = await user_model_1.default.findOne({ email: email });
    if (!isUserExist) {
        throw (0, console_1.error)("user not exist");
    }
    const isPasswordMatch = await bcrypt_1.default.compare(password, isUserExist.password);
    if (!isPasswordMatch) {
        throw (0, console_1.error)("incorrect password");
    }
    const jwtPayload = {
        userEmail: isUserExist.email,
        role: isUserExist.role,
    };
    const accessToken = (0, createToken_1.createToken)(jwtPayload, config_1.default.jwt_access_secret, config_1.default.jwt_access_expires_in);
    const existingUser = isUserExist.toObject();
    delete existingUser.password;
    return {
        user: existingUser,
        token: accessToken,
    };
};
exports.userServices = {
    createUserDB,
    userLogin,
};
