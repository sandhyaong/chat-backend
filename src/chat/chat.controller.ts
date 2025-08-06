import { Controller, Get, Param, Patch, Post, UploadedFile } from '@nestjs/common';
import { ChatService } from './chat.service';
import { FileUpload } from 'src/shared/decorators/file-upload.decorator';

@Controller('chat')
export class ChatController {
    constructor(private readonly chatService: ChatService) {}
// @Get('history/:sender/:receiver')
// async getChatHistory(
//   @Param('sender') sender: string,
//   @Param('receiver') receiver: string,
// ) {
//   return this.chatService.getChatHistory(sender, receiver);
// }
// @Patch('mark-read/:receiver/:sender')
// async markMessagesAsRead(
//   @Param('receiver') receiver: string,
//   @Param('sender') sender: string,
// ) {
//   await this.chatService.markMessagesAsRead(receiver, sender);
//   return { message: 'Messages marked as read' };
// }
@Get('history/:sender/:receiver')
async getChatHistory(
  @Param('sender') sender: string,
  @Param('receiver') receiver: string,
) {
  const roomId = this.getRoomId(sender, receiver);
  return this.chatService.getChatHistory(roomId);
}

private getRoomId(user1: string, user2: string): string {
  return [user1, user2].sort().join('-'); // Ensures consistent room ID
}
// @Post('upload')
// @FileUpload(Object, 'file')
// async uploadFileNew(@UploadedFile() file: Express.Multer.File) {
//   return {
//     message: 'File uploaded successfully',
//     fileUrl: `/uploads/${file.filename}`,
//   };
// }
}
