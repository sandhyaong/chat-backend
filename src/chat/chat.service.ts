import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChatEntity } from './entity/chat.entity';
import { timeStamp } from 'console';
import { MessageStatus } from './dto/updateChatMsg-status.dto';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(ChatEntity)
    private chatRepository: Repository<ChatEntity>,
  ) {}

  // SaveMessage
  async saveMessage(data: {
    astrologerId: string;
    userId: string;
    message: string;
    fileUrl?:string;
    roomId : string;
    sender: string;
  }): Promise<ChatEntity> {
    console.log(typeof data, data, '17');
    const newMessage = this.chatRepository.create(data);
    console.log(data, '18', newMessage);
    return this.chatRepository.save(newMessage);
  }
  async getChatHistory(roomId: string): Promise<ChatEntity[]> {
    return this.chatRepository.find({
      where: { roomId },
      order: { timestamp: 'ASC' },
    });
  }
 
  // async updateUserStatus(
  //   userId: string, 
  //   userType: 'user' | 'astrologer', 
  //   status: string
  // ): Promise<void> {
  //   try {
  //     let query: string;
  //     let params: (string | number)[]; // Explicitly define the type
  
  //     if (userType === 'user') {
  //       query = `UPDATE users SET active_status = ? WHERE id = ?`;
  //       params = [status, userId]; // Ensure types match
  //     } else if (userType === 'astrologer') {
  //       query = `UPDATE astrologers SET availability = ? WHERE id = ?`;
  //       params = [status, userId]; // Ensure types match
  //     } else {
  //       throw new Error('Invalid user type');
  //     }
  
  //     await this.chatRepository.query(query, params);
  //     console.log(`Updated ${userType} ${userId} status to ${status}`);
  //   } catch (error) {
  //     console.error(`Error updating ${userType} status:`, error);
  //   }
  // }
  
  async updateUserStatus(
    id: string, 
    userType: 'user' | 'astrologer', 
    status: string,
    // astrologerId?: string // Accept astrologerId separately
  ): Promise<void> {
    try {
      let queries: string[] = [];
      let params: (string | number)[][] = [];
  
      if (userType === 'user') {
        queries.push(`UPDATE users SET active_status = ? WHERE id = ?`);
        params.push([status, id]);
      }
      if (userType === 'astrologer') { // Use astrologerId if provided
        queries.push(`UPDATE astrologers SET availability = ? WHERE id = ?`);
        params.push([status,id]); 
      }
  
      if (queries.length === 0) {
        throw new Error(`Invalid user type: ${userType}`);
      }
  
      for (let i = 0; i < queries.length; i++) {
        await this.chatRepository.query(queries[i], params[i]);
        console.log(`✅ Updated ${userType} (ID: ${params[i][1]}) status to ${status}`);
      }
    } catch (error) {
      console.error(`❌ Error updating ${userType} (ID: ${id}) status:`, error);
    }
  }
  
  
  
}
