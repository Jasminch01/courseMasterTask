import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { userRouter } from "./app/router/user.routes";

const app: Application = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors());

app.use("/api", userRouter);

app.get("/", (req: Request, res: Response) => {
  res.send("server is online");
  console.log("server is running");
});

export default app;
