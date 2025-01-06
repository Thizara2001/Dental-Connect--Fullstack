"use client";

import { io } from "socket.io-client";
import { useEffect, useState } from "react";

const socket = io();

export default function useSockets() {
  const [transport, setTransport] = useState("N/A");

  useEffect(() => {
    if (socket.connected) {
      onConnect();
    }

    function onConnect() {
      setTransport(socket.io.engine.transport.name);

      socket.io.engine.on("upgrade", (transport) => {
        setTransport(transport.name);
      });

      console.log(`${transport} connected`);
    }

    function onDisconnect() {
      console.log(`${transport} disconnected`);
      setTransport("N/A");
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, [transport]);

  return socket;
}
