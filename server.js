import "dotenv/config";
import app from "./src/app.js";
import connectDB from "./src/common/config/db.js";

const start = async () => {
  //connect to database
  await connectDB();
  app.listen(PORT, () => {
    console.log(`server is running at ${PORT} in ${process.env.NODE_ENV} mode`);
  });
};

start().catch((err) => {
  console.log("Failed to start the server");
  process.exit(1);
});

const PORT = process.env.PORT || 5000;
