import { transports, format } from 'winston';
import { ConfigService } from '@nestjs/config';
import WinstonGelfTransporter from 'winston-gelf-transporter';

const buildLogMessage = (info: any): string => {
  let message = `${info.timestamp} ${info.level}: ${info.message}`;

  if (info.context) {
    message += ` context: ${JSON.stringify(info.context)}`;
  }
 
  if (info.stack) {
    message += ` stack: ${info.stack}`;
  }

  return message;
};

export const WinstonLoggerFactory = (configService: ConfigService) => {
  const transportsArray: any[] = [
    new WinstonGelfTransporter({
      level: 'info',
      handleExceptions: false,
      host: configService.get('GRAYLOG_HOST'),
      port: configService.get('GRAYLOG_PORT'),
      protocol: 'udp',
      hostName: 'audit-engine',
    }),
  ];

  if (configService.get('NODE_ENV') === 'development') {
    transportsArray.push(
      new transports.Console({
        format: format.combine(
          format.colorize({ all: true }),
          format.timestamp({
            format: 'YYYY-MM-DD HH:mm:ss',
          }),
          format.printf(buildLogMessage),
        ),
      }),
    );
  }

  return {
    level: configService.get('LOG_LEVEL'),
    transports: transportsArray,
  };
};
