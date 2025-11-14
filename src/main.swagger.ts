/**
 * Swagger/OpenAPI Configuration
 * 
 * To enable Swagger:
 * 1. Install: npm install --save @nestjs/swagger swagger-ui-express
 * 2. Uncomment the Swagger imports and setup code in main.ts
 * 3. Add @ApiTags and other decorators to your controllers
 */

import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';

export function setupSwagger(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle('Audit Engine API')
    .setDescription(
      'A comprehensive REST API for auditing logs and action tracking. ' +
      'This API provides endpoints for creating audit logs to track user actions and resource changes, ' +
      'with support for querying logs by actor, resource, action type, and date range. ' +
      'Features asynchronous processing via Redis queues for optimal performance.'
    )
    .setVersion('1.0.0')
    .addTag('audit', 'Audit logging endpoints - create and query audit logs')
    .addTag('health', 'Health check endpoints - application status')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .addServer('http://localhost:3000', 'Development server')
    .addServer('https://api.example.com', 'Production server')
    .setContact('Your Name', 'https://github.com/yourusername', 'your.email@example.com')
    .setLicense('MIT', 'https://opensource.org/licenses/MIT')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      tagsSorter: 'alpha',
      operationsSorter: 'alpha',
      docExpansion: 'none',
      filter: true,
      showRequestDuration: true,
    },
    customSiteTitle: 'Audit Engine API Documentation',
    customfavIcon: '/favicon.ico',
    customCss: '.swagger-ui .topbar { display: none }',
  });
}

