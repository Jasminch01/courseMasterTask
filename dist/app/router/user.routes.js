"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRouter = void 0;
const user_controller_1 = require("./../controller/user.controller");
const express_1 = require("express");
const router = (0, express_1.Router)();
router.post("/user/sign-up", user_controller_1.userController.createUser);
router.post("/user/login", user_controller_1.userController.userLogin);
exports.userRouter = router;
