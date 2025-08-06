import {
    WebSocketGateway,
    WebSocketServer,
    OnGatewayConnection,
    OnGatewayDisconnect,
    SubscribeMessage,
    MessageBody,
    ConnectedSocket
  } from '@nestjs/websockets';
  import { Server, Socket } from 'socket.io';
  
  @WebSocketGateway({ namespace: '/call', cors: { origin: "*" } })
  export class VoiceCallGateway implements OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer() server: Server;
    private users = new Map<number, string>(); // Maps userId to socketId
  
    handleConnection(client: Socket) {
      console.log(`Client connected: ${client.id}`);
    }
  
    handleDisconnect(client: Socket) {
      console.log(`Client disconnected: ${client.id}`);
      this.users.forEach((socketId, userId) => {
        if (socketId === client.id) this.users.delete(userId);
      });
    }
  
    @SubscribeMessage('registerUser')
    registerUser(@MessageBody() userId: number, @ConnectedSocket() client: Socket) {
      this.users.set(userId, client.id);
      console.log(`User ${userId} registered with socket ${client.id}`);
    }
  
    @SubscribeMessage('callUser')
    callUser(@MessageBody() data: { callerId: number; receiverId: number; channelId: string }) {
      const receiverSocket = this.users.get(data.receiverId);
      if (receiverSocket) {
        this.server.to(receiverSocket).emit('incomingCall', data);
        console.log(`Incoming call to user ${data.receiverId}`);
      }
      else {
      this.server.emit('userOffline', data.receiverId);
      console.log(`Callee ${data.receiverId} is offline`);
    }
    }
  
    @SubscribeMessage('endCall')
    endCall(@MessageBody() callId: {callId:number}) {
      this.server.emit('callEnded',  callId.callId );
      console.log(`Call ${callId.callId} ended`);
    }
  }
  