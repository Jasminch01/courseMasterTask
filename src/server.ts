import mongoose from "mongoose";
import app from "./app";
import config from "./app/config";

const PORT = config.port;
async function main() {
  try {
    mongoose.connect(config.dburi as string);
    app.listen(PORT, () => {
      console.log(`server is online on port ${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
}

main();
