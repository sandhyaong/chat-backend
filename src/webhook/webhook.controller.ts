import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus } from '@nestjs/common';
import { WebhookService } from './webhook.service';
import { CreateWebhookDto } from './dto/create-webhook.dto';
import { UpdateWebhookDto } from './dto/update-webhook.dto';
import { Response } from 'express';
import axios from 'axios';

@Controller('webhook')
export class WebhookController {
  constructor(private readonly webhookService: WebhookService) {}

  // Webhook
  //  @Post()
  //   handleWebhook(@Body() payload: any, @Res() res: Response) {
  //   console.log('✅ Webhook Received from Make:', payload);
  //   return res.status(HttpStatus.OK).json({
  //   message: 'Webhook received successfully!',
  //   });
  // }

@Post()
async handleWebhook(@Body() body:any, @Res() res:Response){
try{
  const makeWebhookUrl = 'https://hook.eu1.make.com/your-webhook-id';
  const makeResponse = await axios.post(makeWebhookUrl, body)
  return res.status(HttpStatus.OK).json({
    status:'success',
    fromMake:makeResponse.data
  });
}
catch(error){
console.log('Error Forwarding to make.com',error.message);
return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
  status:'error',
  message:'failed to farward make.com',
  error: error.message
})
}
}

  @Post()
  create(@Body() createWebhookDto: CreateWebhookDto) {
    return this.webhookService.create(createWebhookDto);
  }

  @Get()
  findAll() {
    return this.webhookService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.webhookService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateWebhookDto: UpdateWebhookDto) {
    return this.webhookService.update(+id, updateWebhookDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.webhookService.remove(+id);
  }
}
