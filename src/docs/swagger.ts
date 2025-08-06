import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as basicAuth from 'express-basic-auth';

// Define hardcoded Swagger config values (you can change these as needed)
const SWAGGER_CONFIG = {
  title: 'Your API Title',
  description: 'Your API Description',
  version: '1.0',
  tags: [], // Replace with actual tags
  username: 'swagger',  // Replace with your desired username
  password: '12345' // Replace with your desired password
};

const SWAGGER_ENVS = ['local', 'development', 'production'];

export function createDocument(app: INestApplication) {
  const builder = new DocumentBuilder()
    .setTitle(SWAGGER_CONFIG.title)
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      'authorization',
    )
    .setDescription(SWAGGER_CONFIG.description)
    .setVersion(SWAGGER_CONFIG.version);

  // Add tags from hardcoded config
  for (const tag of SWAGGER_CONFIG.tags) {
    builder.addTag(tag);
  }

  const options = builder.build();
  

  const env = process.env.NODE_ENV || 'development'; 
  
  if (SWAGGER_ENVS.includes(env)) {
    // Add Basic Auth for Swagger UI using hardcoded username and password
    app.use(
      '/docs',
      basicAuth({
        challenge: true,
        users: {
          [SWAGGER_CONFIG.username]: SWAGGER_CONFIG.password,
        },
      }),
    );

    // Generate Swagger document
    const document = SwaggerModule.createDocument(app, options);
    SwaggerModule.setup('docs', app, document);
  }
}
