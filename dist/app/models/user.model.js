"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcrypt_1 = __importDefault(require("bcrypt"));
const mongoose_1 = require("mongoose");
const config_1 = __importDefault(require("../config"));
const userSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: ["admin", "student"],
        default: "student",
    },
});
userSchema.pre("save", async function () {
    const user = this; // user
    // hashing password and save into DB
    user.password = await bcrypt_1.default.hash(user.password, Number(config_1.default.bcryptSoltRound));
});
userSchema.post("save", function (user, next) {
    user.password = "";
    next();
});
const user = (0, mongoose_1.model)("users", userSchema);
exports.default = user;
