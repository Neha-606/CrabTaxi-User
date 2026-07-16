import { io } from "socket.io-client";

const socket = io(
  "https://simile-suds-large.ngrok-free.dev",
  {
    transports: ["websocket"],
    autoConnect: true,
  }
);

export default socket;