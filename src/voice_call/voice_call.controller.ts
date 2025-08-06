import { Controller,Post, Body, Get, Param, Query } from '@nestjs/common';
import { VoiceCallService } from './voice_call.service';

@Controller('voice-call')
export class VoiceCallController {
    constructor(private readonly voiceCallService: VoiceCallService) {}


    @Post('start')
    startCall(@Body() body: { callerId: number; receiverId: number, callType: "voice" | "video"  }) {
      return this.voiceCallService.startCall(body.callerId, body.receiverId, body.callType);
    }
  
    @Post('end/:id')
    endCall(@Param('id') id: number) {
      return this.voiceCallService.endCall(id);
    }
  
    @Get()
    getAllCalls() {
      return this.voiceCallService.getActiveCalls();
    }
    
@Post('generate-token')
generateToken(@Body('channelName') channelName: string) {
  return this.voiceCallService.generateAgoraToken(channelName);
}
// User/Astrologer accept call
@Post('accept')
acceptCall(@Body() body: { callId: number; userId: number }) {
  return this.voiceCallService.acceptCall(body.callId, body.userId);
}
// New
 @Post('tokens')
  getToken(@Body() body: { channelName: string; uid: string }) {
  return this.voiceCallService.generateTokens(body.channelName, body.uid);
  }
}
