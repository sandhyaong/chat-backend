import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Column,
} from 'typeorm';
// import { UserEntity } from '../../user/entity/user.entity';
import { ChatRoom } from './chat-room.entity';

@Entity('chat_rooms')
export class ChatRoomUser {
  @PrimaryGeneratedColumn()
  id: string;

  @ManyToOne(() => ChatRoom, (chatRoom) => chatRoom.id, {
    eager: true,
  })
  @JoinColumn({ name: 'room_id' })
  room: ChatRoom;

//   @ManyToOne(() => UserEntity, (user) => user.chatRooms)
//   @JoinColumn({ name: 'user_id' })
//   user: UserEntity;
}
