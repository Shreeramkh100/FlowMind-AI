import app from "./app.js";
import DBConnection from "./config/dbConnection.js";
import RedisConnection from "./config/redisConnection.js";

const PORT = process.env.PORT || 1002;

async function startServer() {
  try {
    await DBConnection();
    await RedisConnection();

    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  } catch (error: unknown) {
    console.error("Server Startup Failed ❌ :", error);
    process.exit(1); //Terminates Node
  }
}

startServer();
