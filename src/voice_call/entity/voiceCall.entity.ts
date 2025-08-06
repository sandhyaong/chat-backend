import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class VoiceCall {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  astrologerId: number; // Host

  @Column()
  userId: number; // Caller

  @Column()
  channelId: string; // Agora Channel

  @Column({ default: 'pending' })//pending, ongoing, completed, failed
  status: string;

  @Column({ type: "enum", enum: ["voice", "video"] })
  callType: "voice" | "video";

  @Column({nullable:true})
  startTime:Date;

  @Column({nullable:true})
  endTime:Date;

  @Column({nullable:true})
  duration:Number;

  @CreateDateColumn()
  createdAt: Date;
}
