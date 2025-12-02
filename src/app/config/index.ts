import dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.join(process.cwd(), ".env") });

export default {
    port : process.env.PORT,
    dburi : process.env.DB_URI,
    bcryptSoltRound : process.env.bcryptSoltRound,
    jwt_access_secret : process.env.jwt_access_secret,
    jwt_access_expires_in : process.env.jwt_access_expires_in
}