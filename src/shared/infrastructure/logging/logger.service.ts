import { Injectable, LoggerService, Scope, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface LogContext {
  requestId?: string;
  userId?: string;
  correlationId?: string;
  [key: string]: unknown;
}

export interface StructuredLog {
  timestamp: string;
  level: string;
  message: string;
  context?: string;
  requestId?: string;
  correlationId?: string;
  userId?: string;
  error?: {
    name: string;
    message: string;
    stack?: string;
  };
  metadata?: Record<string, unknown>;
}

/**
 * Structured JSON logger service for production environments.
 * Outputs logs in JSON format for easy parsing by log aggregation systems.
 */
@Injectable({ scope: Scope.TRANSIENT })
export class StructuredLogger implements LoggerService {
  private context?: string;
  private logContext: LogContext = {};
  private readonly logLevel: string;
  private readonly logFormat: string;
  private readonly isJson: boolean;

  private static readonly LOG_LEVELS: Record<string, number> = {
    error: 0,
    warn: 1,
    log: 2,
    debug: 3,
    verbose: 4,
  };

  constructor(private readonly configService: ConfigService) {
    this.logLevel = this.configService.get<string>('app.logLevel', 'info');
    this.logFormat = this.configService.get<string>('app.logFormat', 'json');
    this.isJson = this.logFormat === 'json';
  }

  setContext(context: string): void {
    this.context = context;
  }

  setLogContext(ctx: LogContext): void {
    this.logContext = { ...this.logContext, ...ctx };
  }

  clearLogContext(): void {
    this.logContext = {};
  }

  log(message: string, ...optionalParams: unknown[]): void {
    this.writeLog('log', message, optionalParams);
  }

  error(message: string, ...optionalParams: unknown[]): void {
    this.writeLog('error', message, optionalParams);
  }

  warn(message: string, ...optionalParams: unknown[]): void {
    this.writeLog('warn', message, optionalParams);
  }

  debug(message: string, ...optionalParams: unknown[]): void {
    this.writeLog('debug', message, optionalParams);
  }

  verbose(message: string, ...optionalParams: unknown[]): void {
    this.writeLog('verbose', message, optionalParams);
  }

  private shouldLog(level: string): boolean {
    const levelPriority = StructuredLogger.LOG_LEVELS[level] ?? 2;
    const configuredPriority =
      StructuredLogger.LOG_LEVELS[this.mapLogLevel(this.logLevel)] ?? 2;
    return levelPriority <= configuredPriority;
  }

  private mapLogLevel(level: string): string {
    // Map common log level names to our internal levels
    const mapping: Record<string, string> = {
      info: 'log',
      warning: 'warn',
      trace: 'verbose',
    };
    return mapping[level] ?? level;
  }

  private writeLog(
    level: string,
    message: string,
    optionalParams: unknown[],
  ): void {
    if (!this.shouldLog(level)) {
      return;
    }

    const context = this.extractContext(optionalParams);
    const error = this.extractError(optionalParams);
    const metadata = this.extractMetadata(optionalParams);

    if (this.isJson) {
      this.writeJsonLog(level, message, context, error, metadata);
    } else {
      this.writeTextLog(level, message, context, error);
    }
  }

  private writeJsonLog(
    level: string,
    message: string,
    context: string | undefined,
    error: Error | undefined,
    metadata: Record<string, unknown> | undefined,
  ): void {
    const log: StructuredLog = {
      timestamp: new Date().toISOString(),
      level: level.toUpperCase(),
      message,
      context: context ?? this.context,
      ...this.logContext,
    };

    if (error) {
      log.error = {
        name: error.name,
        message: error.message,
        stack: error.stack,
      };
    }

    if (metadata && Object.keys(metadata).length > 0) {
      log.metadata = metadata;
    }

    const output = JSON.stringify(log);

    if (level === 'error') {
      process.stderr.write(output + '\n');
    } else {
      process.stdout.write(output + '\n');
    }
  }

  private writeTextLog(
    level: string,
    message: string,
    context: string | undefined,
    error: Error | undefined,
  ): void {
    const timestamp = new Date().toISOString();
    const ctx = context ?? this.context ?? 'Application';
    const prefix = `[${timestamp}] [${level.toUpperCase()}] [${ctx}]`;

    let output = `${prefix} ${message}`;

    if (this.logContext.requestId) {
      output += ` [requestId=${this.logContext.requestId}]`;
    }

    if (error) {
      output += `\n${error.stack ?? error.message}`;
    }

    if (level === 'error') {
      console.error(output);
    } else if (level === 'warn') {
      console.warn(output);
    } else {
      console.log(output);
    }
  }

  private extractContext(params: unknown[]): string | undefined {
    const last = params[params.length - 1];
    if (typeof last === 'string' && !this.isErrorLike(last)) {
      return last;
    }
    return undefined;
  }

  private extractError(params: unknown[]): Error | undefined {
    for (const param of params) {
      if (param instanceof Error) {
        return param;
      }
      if (this.isErrorLike(param)) {
        return param as Error;
      }
    }
    return undefined;
  }

  private extractMetadata(
    params: unknown[],
  ): Record<string, unknown> | undefined {
    for (const param of params) {
      if (
        typeof param === 'object' &&
        param !== null &&
        !(param instanceof Error) &&
        !this.isErrorLike(param)
      ) {
        return param as Record<string, unknown>;
      }
    }
    return undefined;
  }

  private isErrorLike(value: unknown): boolean {
    return (
      typeof value === 'object' &&
      value !== null &&
      'message' in value &&
      'stack' in value
    );
  }
}

/**
 * Factory function to create a NestJS-compatible logger with context.
 */
export function createLogger(
  context: string,
  configService: ConfigService,
): Logger {
  const logger = new StructuredLogger(configService);
  logger.setContext(context);
  return logger as unknown as Logger;
}
