import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export function getSocket(token: string): Socket {
  if (socket?.connected) {
    return socket;
  }

  console.log({ token });
  socket?.removeAllListeners();
  socket?.disconnect();

  socket = io("http://172.31.100.38:3000", {
    auth: { token },
    transports: ["polling", "websocket"],
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionAttempts: 5,
  });

  socket.on("connect", () => {
    console.log("✅ Socket connected:", socket?.id);
  });

  socket.on("connect_error", (error) => {
  console.log("Socket error:", error.message);
  console.log("Description:", (error as any).description?.text ?? (error as any).description);
});

  return socket;
}
