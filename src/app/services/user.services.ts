import bcrypt from "bcrypt";
import { error } from "console";
import user from "../models/user.model";
import { Tuser } from "../utils/type";
import { createToken } from "../utils/createToken";
import config from "../config";
import { Jwt } from "jsonwebtoken";

const createUserDB = async (payload: Tuser) => {
  const existUser = await user.findOne({ email: payload.email });

  if (!existUser) {
    const newUser = user.create(payload);
    return newUser;
  }
  return existUser;
};

const userLogin = async (payload: Tuser) => {
  const email = payload.email;
  const password = payload.password;
  const isUserExist = await user.findOne({ email: email });
  if (!isUserExist) {
    throw error("user not exist");
  }

  const isPasswordMatch = await bcrypt.compare(password, isUserExist.password);

  if (!isPasswordMatch) {
    throw error("incorrect password");
  }

  const jwtPayload = {
    userEmail: isUserExist.email,
    role: isUserExist.role,
  };

  const accessToken = createToken(
    jwtPayload,
    config.jwt_access_secret as string,
    config.jwt_access_expires_in
  );

  const existingUser: Partial<Tuser> = isUserExist.toObject();

  delete existingUser.password;

  return {
    user: existingUser,
    token: accessToken,
  };
};

export const userServices = {
  createUserDB,
  userLogin,
};
