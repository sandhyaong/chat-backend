// src/agora/agora.module.ts

import { Module } from '@nestjs/common';
import { AgoraStreamingService } from './streaming.service';
import { AgoraStreamingController } from './streaming.controller';
import { GenerateTokenStreamingDto } from './entity/streaming.entity';

@Module({
  controllers: [AgoraStreamingController],
  providers: [AgoraStreamingService],
})
export class AgoraStreamingModule {}
