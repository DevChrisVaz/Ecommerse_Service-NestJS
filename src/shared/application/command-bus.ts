import { Command } from './command';
import { CommandHandler } from './command-handler';

/**
 * Abstract command bus for dispatching commands to their handlers.
 * This is a port that can be implemented by different infrastructure adapters.
 */
export abstract class CommandBus {
  /**
   * Dispatch a command to its registered handler.
   * @param command The command to dispatch
   * @returns The result of the command execution
   * @throws Error if no handler is registered for the command type
   */
  abstract dispatch<TCommand extends Command, TResult>(
    command: TCommand,
  ): Promise<TResult>;

  /**
   * Alias for dispatch - execute a command.
   */
  execute<TCommand extends Command, TResult>(
    command: TCommand,
  ): Promise<TResult> {
    return this.dispatch(command);
  }

  /**
   * Register a command handler.
   * @param commandType The command class to handle
   * @param handler The handler instance
   */
  abstract register<TCommand extends Command, TResult>(
    commandType: new (...args: unknown[]) => TCommand,
    handler: CommandHandler<TCommand, TResult>,
  ): void;
}

/**
 * In-memory implementation of CommandBus.
 * Suitable for single-process applications.
 */
export class InMemoryCommandBus extends CommandBus {
  private handlers: Map<
    new (...args: unknown[]) => Command,
    CommandHandler<Command, unknown>
  > = new Map();

  async dispatch<TCommand extends Command, TResult>(
    command: TCommand,
  ): Promise<TResult> {
    const commandType = command.constructor as new (
      ...args: unknown[]
    ) => TCommand;
    const handler = this.handlers.get(commandType);

    if (!handler) {
      throw new Error(`No handler registered for command: ${commandType.name}`);
    }

    return handler.execute(command) as Promise<TResult>;
  }

  register<TCommand extends Command, TResult>(
    commandType: new (...args: unknown[]) => TCommand,
    handler: CommandHandler<TCommand, TResult>,
  ): void {
    if (this.handlers.has(commandType)) {
      throw new Error(
        `Handler already registered for command: ${commandType.name}`,
      );
    }
    this.handlers.set(commandType, handler as CommandHandler<Command, unknown>);
  }

  /**
   * Check if a handler is registered for a command type.
   */
  hasHandler(commandType: new (...args: unknown[]) => Command): boolean {
    return this.handlers.has(commandType);
  }

  /**
   * Clear all registered handlers (useful for testing).
   */
  clear(): void {
    this.handlers.clear();
  }
}
