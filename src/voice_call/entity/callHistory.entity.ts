import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class CallHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  channelName: string;

  @Column()
  userId: number;

  @CreateDateColumn()
  joinedAt: Date;

  @CreateDateColumn()
  leftAt: Date;
}
