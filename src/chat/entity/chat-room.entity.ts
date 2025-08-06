import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('rooms')
export class ChatRoom {
  @PrimaryColumn()
  id: string;

  @Column({ nullable: true })
  name: string;
}
