import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';
import { MessageStatus } from '../dto/updateChatMsg-status.dto';

@Entity('chat_entity')
export class ChatEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  astrologerId: string;

  @Column({ nullable: true })
  userId: string;

  @Column({ nullable: true })
  message: string;

  @Column({nullable:true})
  roomId:string;
  
  @Column({ nullable: true })
  sender: string;

  @Column({ nullable: true })
  fileUrl: string;

  @CreateDateColumn()
  timestamp: Date;
}
