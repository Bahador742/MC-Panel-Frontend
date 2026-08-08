import { io } from "socket.io-client";

export const monitoringSocket = io(
  `http://localhost:5834/monitoring`,
  {
    autoConnect: false,
    withCredentials: true,
  },
);