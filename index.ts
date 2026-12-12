import { Server } from "colyseus";
import { WebSocketTransport } from "@colyseus/ws-transport";
import { createServer } from "node:http";
import { app } from "./http.js";
import { OfficeRoom } from "./office-room.js";
import { env } from "./config.js";

const httpServer = createServer(app);
const gameServer = new Server({ transport: new WebSocketTransport({ server: httpServer }) });
gameServer.define("office", OfficeRoom);
httpServer.listen(env.PORT, () => console.log(`Pixel Office server listening on :${env.PORT}`));
const shutdown = async () => { await gameServer.gracefullyShutdown(false); httpServer.close(); process.exit(0); };
process.on("SIGINT", shutdown); process.on("SIGTERM", shutdown);
