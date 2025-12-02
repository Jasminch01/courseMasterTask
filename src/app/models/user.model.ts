import bcrypt from "bcrypt";
import { model, Schema } from "mongoose";
import { Tuser } from "../utils/type";
import config from "../config";
const userSchema = new Schema<Tuser>({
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
  user.password = await bcrypt.hash(
    user.password,
    Number(config.bcryptSoltRound)
  );
});

userSchema.post("save", function (user, next) {
  user.password = "";
  next();
});

const user = model<Tuser>("users", userSchema);

export default user;
