import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
export enum MessageStatus {
  Read = 'read',
  Unread = 'unread',
  Delivered = 'delivered',
}
export class UpdateMsgStatusDto {
  @ApiProperty({
    description: 'The status of the offer',
    enum: MessageStatus,
    default: MessageStatus.Unread,
  })
  @IsEnum(MessageStatus)
  messageStatus: MessageStatus;
}
