import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';
import {
  validate,
  ValidationError as ClassValidatorError,
} from 'class-validator';
import { plainToInstance } from 'class-transformer';

export interface ValidationPipeOptions {
  transform?: boolean;
  whitelist?: boolean;
  forbidNonWhitelisted?: boolean;
  forbidUnknownValues?: boolean;
  skipMissingProperties?: boolean;
  skipNullProperties?: boolean;
  skipUndefinedProperties?: boolean;
  groups?: string[];
}

/**
 * Custom validation pipe that integrates with class-validator
 * and returns structured error responses.
 */
@Injectable()
export class CustomValidationPipe implements PipeTransform {
  private readonly options: ValidationPipeOptions;

  constructor(options: ValidationPipeOptions = {}) {
    this.options = {
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      forbidUnknownValues: true,
      ...options,
    };
  }

  async transform(
    value: unknown,
    metadata: ArgumentMetadata,
  ): Promise<unknown> {
    const { metatype } = metadata;

    // Skip validation for primitive types
    if (!metatype || !this.toValidate(metatype)) {
      return value;
    }

    // Transform plain object to class instance
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const object: object = plainToInstance(metatype, value as object, {
      enableImplicitConversion: true,
      excludeExtraneousValues: this.options.whitelist,
    });

    // Validate
    const errors = await validate(object, {
      whitelist: this.options.whitelist,
      forbidNonWhitelisted: this.options.forbidNonWhitelisted,
      forbidUnknownValues: this.options.forbidUnknownValues,
      skipMissingProperties: this.options.skipMissingProperties,
      skipNullProperties: this.options.skipNullProperties,
      skipUndefinedProperties: this.options.skipUndefinedProperties,
      groups: this.options.groups,
    });

    if (errors.length > 0) {
      const formattedErrors = this.formatErrors(errors);
      throw new BadRequestException({
        message: formattedErrors,
        error: 'Validation Failed',
        statusCode: 400,
      });
    }

    return this.options.transform ? object : value;
  }

  private toValidate(metatype: new (...args: unknown[]) => unknown): boolean {
    const types: (new (...args: unknown[]) => unknown)[] = [
      String,
      Boolean,
      Number,
      Array,
      Object,
    ];
    return !types.includes(metatype);
  }

  private formatErrors(errors: ClassValidatorError[]): string[] {
    return errors.flatMap((error) => this.extractErrors(error, ''));
  }

  private extractErrors(
    error: ClassValidatorError,
    parentPath: string,
  ): string[] {
    const propertyPath = parentPath
      ? `${parentPath}.${error.property}`
      : error.property;

    const messages: string[] = [];

    // Add constraint messages for this property
    if (error.constraints) {
      const constraintMessages = Object.values(error.constraints).map(
        (message) => `${propertyPath}: ${message}`,
      );
      messages.push(...constraintMessages);
    }

    // Recursively extract nested errors
    if (error.children && error.children.length > 0) {
      for (const child of error.children) {
        messages.push(...this.extractErrors(child, propertyPath));
      }
    }

    return messages;
  }
}

/**
 * Default validation pipe instance for global use.
 */
export const defaultValidationPipe = new CustomValidationPipe();
