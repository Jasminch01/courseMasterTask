import app from "./app.js";

const port = 5000;
async function main() {
  app.listen(port, () => {
    console.log(`server is online on port ${port}`);
  });
}

main();
