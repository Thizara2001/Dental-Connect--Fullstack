import { createServer } from "node:http";
import next from "next";
import { Server } from "socket.io";
import { registerSocketHandlers } from "@/app/lib/sockets";
import Config from "@/config";

const dev = Config.NODE_ENV !== "production";
const hostname = Config.HOSTNAME;
const port = Config.PORT;
const app = next({ dev, hostname, port });
const handler = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer(handler);

  const io = new Server(httpServer);

  registerSocketHandlers(io);

  httpServer
    .once("error", (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(port, () => {
      // noinspection HttpUrlsUsage
      console.log(`> Ready on http://${hostname}:${port}`);
    });
});
