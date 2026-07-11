import { config } from "./config.js";
import { createApp } from "./app.js";
import { prisma } from "./prisma/client.js";

const startServer = async () => {
  try {
    await prisma.$connect();
    const app = createApp();

    const server = app.listen(config.PORT, () => {
      console.log(`TaskForge API running on port ${config.PORT}`);
    });

    const shutdown = async () => {
      console.log("Shutting down API");
      server.close(async () => {
        await prisma.$disconnect();
        process.exit(0);
      });
    };

    process.on("SIGTERM", shutdown);
    process.on("SIGINT", shutdown);
  } catch (error) {
    console.error("Failed to start server", error);
    await prisma.$disconnect();
    process.exit(1);
  }
};

void startServer();
