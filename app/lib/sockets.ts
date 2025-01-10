import { Server, Socket } from "socket.io";
import { verifyMeetToken } from "@/app/lib/crypto";
import getDb from "@/app/lib/db";
import { ObjectId } from "bson";
import { DbMeet } from "@/app/lib/definitions";

const handlers = {
  onJoinRoom: async (socket: Socket, { meetToken }: { meetToken: string }) => {
    const { meetId } = await verifyMeetToken(meetToken);
    socket.join(meetId);
    console.log(`Socket ${socket.id} joined room ${meetId}`);
  },

  onUpdateMeet: async (
    socket: Socket,
    {
      meetToken,
      data,
    }: {
      meetToken: string;
      data: { name: string; value: unknown };
    },
  ) => {
    const { meetId } = await verifyMeetToken(meetToken);
    const db = await getDb();
    const meets = db.collection<DbMeet>("meets");
    await meets.updateOne(
      { _id: new ObjectId(meetId) },
      { $set: { [data.name]: data.value } },
    );
    socket.to(meetId).emit(`update-${data.name}`, data.value);
    console.log(
      `Socket ${socket.id} updated meet ${meetId} {${data.name}: ${data.value}}`,
    );
  },

  onSendMessage: async (
    socket: Socket,
    io: Server,
    {
      meetToken,
      message,
    }: {
      meetToken: string;
      message: string;
    },
  ) => {
    const { meetId, role } = await verifyMeetToken(meetToken);
    const chatMessage = {
      sender: role,
      message,
      timestamp: new Date(
        new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" }),
      ).valueOf(),
    };
    const db = await getDb();
    const meets = db.collection<DbMeet>("meets");
    await meets.updateOne(
      { _id: new ObjectId(meetId) },
      {
        $push: {
          chat: chatMessage,
        },
      },
    );
    io.to(meetId).emit("receive-message", chatMessage);
    console.log(`Socket ${socket.id} sent message to meet ${meetId}`);
  },

  onEndMeet: async (
    socket: Socket,
    io: Server,
    { meetToken }: { meetToken: string },
  ) => {
    const { meetId } = await verifyMeetToken(meetToken);
    io.to(meetId).emit("end-meet");
    console.log(`Socket ${socket.id} ended meet ${meetId}`);
  },

  onDisconnect: (socket: Socket) => {
    console.log(`User disconnected: ${socket.id}`);
  },
};

export function registerSocketHandlers(io: Server) {
  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on("join-room", async (data) => {
      await handlers.onJoinRoom(socket, data);
    });

    socket.on("update-meet", async (data) => {
      await handlers.onUpdateMeet(socket, data);
    });

    socket.on("send-message", async (data) => {
      await handlers.onSendMessage(socket, io, data);
    });

    socket.on("end-meet", async (data) => {
      await handlers.onEndMeet(socket, io, data);
    });

    socket.on("disconnect", () => {
      handlers.onDisconnect(socket);
    });
  });
}
