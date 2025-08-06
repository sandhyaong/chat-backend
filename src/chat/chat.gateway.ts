import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  MessageBody,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { ChatService } from "./chat.service";

@WebSocketGateway({
  cors: true,
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;
  private activeRooms = new Map<string, string>(); // Store room mappings

  constructor(private readonly chatService: ChatService) {}

  handleConnection(client: Socket) {
    try {
      const userId = client.handshake.query.userId || client.id;
      // const role: 'user' | 'astrologer' = client.handshake.headers.role
      const role = client.handshake.headers.role as 'user' | 'astrologer';
      const astrologerId = client.handshake.query.astrologerId;

      console.log(`User with Id: ${userId} and Role: ${role} connected`);
      console.log(`User with Id : ${userId} connected`);
      client.data.user = userId;
      // Update user status in database
      
      if (role === 'astrologer' && astrologerId) {
        this.chatService.updateUserStatus(astrologerId.toString(), role, "online"); // Use astrologerId
      } else {
        this.chatService.updateUserStatus(userId.toString(), role, "online"); // Use userId
      }

      // Notify that the user is online but only in their private room
      const roomId = this.getUserRoom(userId.toString());
      this.server.emit("userOnline", { userId, status: "online" });
      this.server.to(roomId).emit("userOnline", { userId, status: "online" });
      client.emit("connection_success", { userId: client.data.user });
    } catch (error) {
      console.error("Connection error:", error);
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    console.log(client.data.user,"633")
    const userId = client.data.user;
    console.log(userId),"62";
    if (!userId) return;

    console.log(`User ${userId} disconnected`);

    // Get the private room ID for this user
    const roomId = this.getUserRoom(userId.toString());

    // Notify only their private room that the user is offline
    this.server.to(roomId).emit("userOffline", { userId, status: "offline" });
    // Update user status in database
    // this.chatService.updateUserStatus(userId.toString(), "offline");
    this.chatService.updateUserStatus(userId.toString(), "user", "offline");
    // Leave the room
    client.leave(roomId);
  }

  @SubscribeMessage("sendMessage")
  async handleMessage(
    client: Socket,
    @MessageBody()
    messageData: {
      astrologerId: string;
      userId: string;
      message: string;
      fileUrl?: string;
      sender: string;
    }
  ) {
    const astrologerId = messageData.astrologerId;
    const receiverId = messageData.userId; // Receiver is passed in payload

    console.log("Sender (Astrologer):", astrologerId);
    console.log("Receiver (User):", receiverId);
    console.log("Received Message:", messageData);

    if (!receiverId || (!messageData.message && !messageData.fileUrl)) {
      console.error("Missing required data");
      return;
    }

    // Generate a unique room ID
    const roomId = this.getRoomId(astrologerId, receiverId);
    console.log("Generated Room ID:", roomId);

    // Check if the room exists, otherwise create it
    if (!this.activeRooms.has(roomId)) {
      this.activeRooms.set(roomId, roomId);
    }

    // Join the sender (astrologer) to the room
    const senderSocket = this.getClientSocket(astrologerId);
    if (senderSocket) senderSocket.join(roomId);

    // Join the receiver (user) to the room
    const receiverSocket = this.getClientSocket(receiverId);
    if (receiverSocket) receiverSocket.join(roomId);

    // Save message in the database
    const savedMessage = await this.chatService.saveMessage({
      astrologerId: astrologerId,
      userId: receiverId,
      message: messageData.message,
      fileUrl: messageData.fileUrl || "",
      roomId,
      sender: messageData.sender,
    });

    console.log("Saved Message:", savedMessage);

    // Emit the message to the room
    this.server.to(roomId).emit("receiveMessage", savedMessage);
  }

  private getRoomId(user1: string, user2: string): string {
    return [user1, user2].sort().join("-"); // Ensures unique & consistent room ID
  }

  private getClientSocket(userId: string): Socket | undefined {
    return [...this.server.sockets.sockets.values()].find(
      (socket) => socket.data.user === userId
    );
  }
  private getUserRoom(userId: string): string {
    // Check if user is chatting with an astrologer
    for (const [roomId, users] of this.activeRooms.entries()) {
      if (users.includes(userId)) {
        return roomId;
      }
    }
    return userId; // Default room (if no active room found)
  }
  @SubscribeMessage("typing")
  handleTyping(
    client: Socket,
    @MessageBody() data: { astrologerId: string; userId: string; isTyping: boolean }
  ) {
    const roomId = this.getRoomId(data.astrologerId, data.userId);
  
    console.log(`📡 Typing event in room: ${roomId}`, data); // ✅ Debug log
  
    this.server.to(roomId).emit("typing", {
      userId: data.userId,
      isTyping: data.isTyping,
    });
  }
  
}
