import { userController } from "./../controller/user.controller";
import { Router } from "express";

const router = Router();

router.post("/user/sign-up", userController.createUser);
router.post("/user/login", userController.userLogin);

export const userRouter = router;
