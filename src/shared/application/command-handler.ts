import { Command } from './command';

/**
 * Interface for command handlers.
 * Each command type should have exactly one handler.
 */
export interface CommandHandler<TCommand extends Command, TResult = void> {
  /**
   * Execute the command and return the result.
   */
  execute(command: TCommand): Promise<TResult>;
}

/**
 * Decorator metadata key for command handler registration.
 */
export const COMMAND_HANDLER_METADATA = 'COMMAND_HANDLER_METADATA';

/**
 * Decorator to mark a class as a command handler for a specific command type.
 */
export function CommandHandlerFor<TCommand extends Command>(
  command: new (...args: unknown[]) => TCommand,
): ClassDecorator {
  return (target: object) => {
    Reflect.defineMetadata(COMMAND_HANDLER_METADATA, command, target);
  };
}

/**
 * Get the command type that a handler handles.
 */
export function getHandledCommand(
  handler: object,
): (new (...args: unknown[]) => Command) | undefined {
  return Reflect.getMetadata(COMMAND_HANDLER_METADATA, handler.constructor) as
    | (new (...args: unknown[]) => Command)
    | undefined;
}

// Alias for backward compatibility
export type ICommandHandler<
  TCommand extends Command,
  TResult = void,
> = CommandHandler<TCommand, TResult>;
