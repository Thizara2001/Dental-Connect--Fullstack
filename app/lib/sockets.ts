import { Server, Socket } from "socket.io";

const handlers = {
  onDisconnect: (socket: Socket) => {
    console.log(`User disconnected: ${socket.id}`);
  },
};

export function registerSocketHandlers(io: Server) {
  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on("disconnect", () => {
      handlers.onDisconnect(socket);
    });
  });
}
