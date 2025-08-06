import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class GenerateTokenStreamingDto {
  @IsString()
  @IsNotEmpty()
  channel: string;

  @IsString()
  @IsNotEmpty()
  uid: string;

  @IsBoolean()
  isBroadcaster: boolean;
}
