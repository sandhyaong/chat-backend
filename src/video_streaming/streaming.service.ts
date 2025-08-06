import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  RtcTokenBuilder,
  RtmTokenBuilder,
  RtcRole,
  RtmRole,
} from 'agora-access-token';
import * as dotenv from "dotenv";
import { GenerateTokenStreamingDto } from './entity/streaming.entity';
import { Repository } from 'typeorm';
dotenv.config();

@Injectable()
export class AgoraStreamingService {
  private readonly APP_ID: string;
  private readonly APP_CERTIFICATE: string;
    private expirationTimeInSeconds = 3600;
  constructor(
    // @InjectRepository(GenerateTokenStreamingDto) private liveStreamingRepo: Repository<GenerateTokenStreamingDto>,
  ) {
    this.APP_ID = process.env.AGORA_APP_ID || "";
    this.APP_CERTIFICATE = process.env.AGORA_APP_CERTIFICATE || "";
    //   private expirationTimeInSeconds = 3600;
  }
  generateTokens(channel: string, uid: string, isBroadcaster: boolean) {
    const currentTimestamp = Math.floor(Date.now() / 1000);
    const privilegeExpiredTs = currentTimestamp + this.expirationTimeInSeconds;

    const rtcToken = RtcTokenBuilder.buildTokenWithUid(
      this.APP_ID,
      this.APP_CERTIFICATE,
      channel,
      parseInt(uid),
      isBroadcaster ? RtcRole.PUBLISHER : RtcRole.SUBSCRIBER,
      privilegeExpiredTs
    );

    const rtmToken = RtmTokenBuilder.buildToken(
      this.APP_ID,
      this.APP_CERTIFICATE,
      uid,
      RtmRole.Rtm_User,
      privilegeExpiredTs
    );

    return {
      rtcToken,
      rtmToken,
    };
  }
}
