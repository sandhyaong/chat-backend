import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChatModule } from './chat/chat.module';
import { ConfigModule } from '@nestjs/config';
import { ChatEntity } from './chat/entity/chat.entity';
import { ServeStaticModule } from '@nestjs/serve-static';
import * as path from 'path';
import { MulterModule } from '@nestjs/platform-express';
import { VoiceCallModule } from './voice_call/voice_call.module';
import { VoiceCall } from './voice_call/entity/voiceCall.entity';
import { AgoraStreamingModule } from './video_streaming/streaming.module';
import { WebhookModule } from './webhook/webhook.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: process.env.DB_TYPE as "mysql",
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || "3306", 10),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      autoLoadEntities: true,
      synchronize: true
    }),
    TypeOrmModule.forFeature([ChatEntity,VoiceCall]),
    MulterModule.register(),
    ChatModule,
    ServeStaticModule.forRoot({
      rootPath: path.resolve('uploads'), 
      serveRoot: '/uploads',
    }),
    VoiceCallModule,
    AgoraStreamingModule,
    WebhookModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
