"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const console_1 = require("console");
const config_1 = __importDefault(require("../config"));
const user_model_1 = __importDefault(require("../models/user.model"));
const auth = (req, res, next) => {
    try {
        const token = req.cookies.accessToken;
        if (!token) {
            res.status(403).json({
                message: console_1.error instanceof Error ? console_1.error.message : "unauthorize access",
            });
        }
        const decoded = jsonwebtoken_1.default.verify(token, config_1.default.jwt_access_secret);
        const { userEmail, role } = decoded;
        console.log(role, userEmail);
        const isUserExist = user_model_1.default.findOne({ email: userEmail });
        if (!isUserExist) {
            res.status(404).json({
                message: console_1.error instanceof Error ? console_1.error.message : "user not found",
            });
        }
        next();
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : "user authorization failed",
        });
    }
};
exports.auth = auth;
