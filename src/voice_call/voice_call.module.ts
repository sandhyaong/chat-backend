import { Module } from '@nestjs/common';
import { VoiceCallService } from './voice_call.service';
import { VoiceCallController } from './voice_call.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VoiceCall } from './entity/voiceCall.entity';
// import { VoiceCallGateway } from './voice-call.gateway';

@Module({
  imports: [
    TypeOrmModule.forFeature([VoiceCall]),
  ],
  providers: [VoiceCallService,
    // VoiceCallGateway
  ],
  controllers: [VoiceCallController],
  exports:[VoiceCallService]
})
export class VoiceCallModule {}
