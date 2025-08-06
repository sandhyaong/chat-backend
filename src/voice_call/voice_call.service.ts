import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { VoiceCall } from "./entity/voiceCall.entity";
import { RtcTokenBuilder, RtcRole, RtmTokenBuilder, RtmRole } from "agora-access-token";
import * as dotenv from "dotenv";
// import { VoiceCallGateway } from "./voice-call.gateway";

dotenv.config();
// 
@Injectable()
export class VoiceCallService {
  private readonly APP_ID: string;
  private readonly APP_CERTIFICATE: string;
  // private readonly AGORA_APP_ID = "045b5a5c5aac49f3b6260a4495a80e50";
  // private readonly AGORA_APP_CERTIFICATE = "1e2fe0b20c7d4694b973fce2c24e6c44";

  constructor(
    @InjectRepository(VoiceCall) private voiceCallRepo: Repository<VoiceCall>,
    // private readonly callGateway: VoiceCallGateway
  ) {
    this.APP_ID = process.env.AGORA_APP_ID || "";
    this.APP_CERTIFICATE = process.env.AGORA_APP_CERTIFICATE || "";
  }

  generateAgoraToken(channelName: string): {
    token: string;
    channelName: string;
  } {
    if (!channelName) throw new Error("Channel name is required");

    const role = RtcRole.PUBLISHER;
    const uid = 0; // Can be set dynamically if needed
    const expireTime = Math.floor(Date.now() / 1000) + 3600; // Token valid for 1 hour

    const token = RtcTokenBuilder.buildTokenWithUid(
      this.APP_ID,
      this.APP_CERTIFICATE,
      channelName,
      uid,
      role,
      expireTime
    );

    return { token, channelName };
  }

// Video and voice call

async startCall(astrologerId: number, userId: number, callType: "voice" | "video") {
  const channelId = `call_${astrologerId}_${userId}_${callType}`;
  const expirationTime = Math.floor(Date.now() / 1000) + 3600;

  const astrologerToken = RtcTokenBuilder.buildTokenWithUid(
    this.APP_ID,
    this.APP_CERTIFICATE,
    channelId,
    astrologerId,
    RtcRole.PUBLISHER,
    expirationTime
  );

  const userToken = RtcTokenBuilder.buildTokenWithUid(
    this.APP_ID,
    this.APP_CERTIFICATE,
    channelId,
    userId,
    RtcRole.SUBSCRIBER,
    expirationTime
  );

  const call = this.voiceCallRepo.create({
    astrologerId,
    userId,
    channelId,
    startTime: new Date(),
    status: "ongoing",
    callType, // 'voice' or 'video'
  });

  // await this.voiceCallRepo.save(call);
  const savedCall = await this.voiceCallRepo.save(call); 
    // Emit WebSocket event
    // this.callGateway.callUser({ callerId: astrologerId, receiverId: userId, channelId });
  return { callId: savedCall.id, channelId, astrologerToken, userToken, callType };
  // return this.voiceCallRepo.save(call);
}
async endCall(callId: number) {
  const call = await this.voiceCallRepo.findOne({ where: { id: callId } });
  if (!call) throw new Error("Call not found");

  const endTime = new Date();
  const duration = Math.round((endTime.getTime() - call.startTime.getTime()) / 1000); // in seconds

  call.endTime = endTime;
  call.duration = duration;
  call.status = "completed";

  return this.voiceCallRepo.save(call);
}
  async getActiveCalls() {
    // return this.voiceCallRepo.find({ where: { status: "active" } });
    return this.voiceCallRepo.find();
  }
  // User/Astrologer Accept call
  async acceptCall(callId: number, userId: number) {
    const call = await this.voiceCallRepo.findOne({ where: { id: callId } });
  
    if (!call) {
      throw new Error("Call not found");
    }
  
    if (call.userId !== userId) {
      throw new Error("Unauthorized: User is not the receiver of this call.");
    }
  
    if (call.status !== "ongoing") {
      throw new Error("Call is not available for accepting.");
    }
  
    // Generate Agora Token for user
    const agoraToken = this.generateAgoraToken(call.channelId);
  
    // Update call status to 'accepted'
    call.status = "accepted";
    await this.voiceCallRepo.save(call);
  
    return {
      message: "Call accepted successfully",
      agoraToken,
      channelId: call.channelId,
    };
  }
  // New
    generateTokens(channel: string, uid: string) {
    const appID = process.env.AGORA_APP_ID!;
    const appCertificate = process.env.AGORA_APP_CERTIFICATE!;
    const expirationTimeInSeconds = 3600;
    const currentTimestamp = Math.floor(Date.now() / 1000);
    const privilegeExpiredTs = currentTimestamp + expirationTimeInSeconds;
    console.log({ appID, appCertificate, channel, uid });

    const rtcToken = RtcTokenBuilder.buildTokenWithUid(
      appID,
      appCertificate,
      channel,
      parseInt(uid),
      RtcRole.PUBLISHER,
      privilegeExpiredTs
    );

    const rtmToken = RtmTokenBuilder.buildToken(
      appID,
      appCertificate,
      uid,
      RtmRole.Rtm_User,
      privilegeExpiredTs
    );

    return { rtcToken, rtmToken };
  }
}
