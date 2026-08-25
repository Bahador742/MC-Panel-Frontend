import { io } from "socket.io-client";

export const minecraftSocket = io(
  `http://localhost:5834/minecraft`,
  {
    autoConnect: false,
    withCredentials: true,
    reconnection: true
  },
);