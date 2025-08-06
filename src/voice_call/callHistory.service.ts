import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CallHistory } from './entity/callHistory.entity';

@Injectable()
export class CallHistoryService {
  constructor(
    @InjectRepository(CallHistory)
    private callHistoryRepo: Repository<CallHistory>,
  ) {}

  async logJoin(channel: string, userId: number) {
    const call = this.callHistoryRepo.create({ channelName: channel, userId });
    return this.callHistoryRepo.save(call);
  }

  async logLeave(id: number) {
    return this.callHistoryRepo.update(id, { leftAt: new Date() });
  }
}
