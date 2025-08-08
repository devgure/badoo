// backend/src/chat/gateway/chat.gateway.ts
import { WebSocketGateway, SubscribeMessage, WebSocketServer, OnGatewayInit } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({ cors: true })
export class ChatGateway implements OnGatewayInit {
  @WebSocketServer() server: Server;

  afterInit() {
    console.log('Socket.IO Server Initialized');
  }

  @SubscribeMessage('sendMessage')
  handleMessage(client: Socket, payload: { chatId: string; senderId: string; content: string }) {
    // Broadcast to room
    this.server.to(payload.chatId).emit('newMessage', payload);
  }

  @SubscribeMessage('joinChat')
  handleJoin(client: Socket, chatId: string) {
    client.join(chatId);
  }
}