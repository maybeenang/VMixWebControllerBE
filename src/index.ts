import express, { Request, Response } from "express";
import { createServer } from "http";
import { SocketIoServer } from "./socketIoServer";
import Logger from "./utils/Logger";

const PORT = Number(process.env.LOCAL_PORT) || 3000;
const app = express();

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

const server = createServer(app);
const socketIoServer = new SocketIoServer(server);
socketIoServer.init();

server.listen(PORT, () => {
  Logger.info(`Server running on http://localhost:${PORT}`);
});
