import jwt from "jsonwebtoken";

export const createToken = (
  jwtPayload: { userEmail: string; role: string },
  secret: string,
  expiresIn: any
) => {
  return jwt.sign(jwtPayload, secret as jwt.Secret, {
    expiresIn,
  });
};
