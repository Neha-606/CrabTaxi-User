import API from "./API";

export const createRoom = (data) =>
  API.post("/api/v1/chat/room", data);

export const sendMessage = (data) =>
  API.post("/api/v1/chat/message", data);

export const getMessages = (roomId) =>
  API.get(`/api/v1/chat/messages/${roomId}`);