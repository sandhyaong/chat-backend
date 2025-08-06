import { Controller, Post, Body } from '@nestjs/common';
import { AgoraStreamingService } from './streaming.service';
import { GenerateTokenStreamingDto } from './entity/streaming.entity';

@Controller('agora')
export class AgoraStreamingController {
  constructor(private readonly agoraService: AgoraStreamingService) {}

  @Post('tokens')
  generateTokens(@Body() body: GenerateTokenStreamingDto) {
    return this.agoraService.generateTokens(
      body.channel,
      body.uid,
      body.isBroadcaster
    );
  }
}
