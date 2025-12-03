import { Command } from '../application/command';
import { CommandBus } from '../application/command-bus';
import { CommandHandler } from '../application/command-handler';

interface ExecutedCommand {
  command: Command;
  result?: unknown;
  error?: Error;
  timestamp: Date;
}

/**
 * Mock command bus for testing that tracks executed commands.
 */
export class MockCommandBus extends CommandBus {
  private executedCommands: ExecutedCommand[] = [];
  private handlers: Map<string, CommandHandler<Command, unknown>> = new Map();
  private mockResults: Map<string, unknown> = new Map();
  private mockErrors: Map<string, Error> = new Map();

  async dispatch<TCommand extends Command, TResult>(
    command: TCommand,
  ): Promise<TResult> {
    const commandName = command.constructor.name;

    // Check for mock error
    if (this.mockErrors.has(commandName)) {
      const error = this.mockErrors.get(commandName)!;
      this.executedCommands.push({
        command,
        error,
        timestamp: new Date(),
      });
      throw error;
    }

    // Check for mock result
    if (this.mockResults.has(commandName)) {
      const result = this.mockResults.get(commandName) as TResult;
      this.executedCommands.push({
        command,
        result,
        timestamp: new Date(),
      });
      return result;
    }

    // Check for registered handler
    const handler = this.handlers.get(commandName);
    if (handler) {
      const result = (await handler.execute(command)) as TResult;
      this.executedCommands.push({
        command,
        result,
        timestamp: new Date(),
      });
      return result;
    }

    // Default: record command and return undefined
    this.executedCommands.push({
      command,
      timestamp: new Date(),
    });
    return undefined as TResult;
  }

  register<TCommand extends Command, TResult>(
    commandType: new (...args: unknown[]) => TCommand,
    handler: CommandHandler<TCommand, TResult>,
  ): void {
    this.handlers.set(
      commandType.name,
      handler as CommandHandler<Command, unknown>,
    );
  }

  // Test helpers
  mockResult<TCommand extends Command, TResult>(
    commandType: new (...args: unknown[]) => TCommand,
    result: TResult,
  ): void {
    this.mockResults.set(commandType.name, result);
  }

  mockError<TCommand extends Command>(
    commandType: new (...args: unknown[]) => TCommand,
    error: Error,
  ): void {
    this.mockErrors.set(commandType.name, error);
  }

  getExecutedCommands(): ExecutedCommand[] {
    return [...this.executedCommands];
  }

  getCommandsByType<TCommand extends Command>(
    commandType: new (...args: unknown[]) => TCommand,
  ): TCommand[] {
    return this.executedCommands
      .filter((ec) => ec.command.constructor.name === commandType.name)
      .map((ec) => ec.command as TCommand);
  }

  getLastCommand(): Command | undefined {
    const last = this.executedCommands[this.executedCommands.length - 1];
    return last?.command;
  }

  wasExecuted<TCommand extends Command>(
    commandType: new (...args: unknown[]) => TCommand,
  ): boolean {
    return this.executedCommands.some(
      (ec) => ec.command.constructor.name === commandType.name,
    );
  }

  countExecutions<TCommand extends Command>(
    commandType?: new (...args: unknown[]) => TCommand,
  ): number {
    if (commandType) {
      return this.executedCommands.filter(
        (ec) => ec.command.constructor.name === commandType.name,
      ).length;
    }
    return this.executedCommands.length;
  }

  clear(): void {
    this.executedCommands = [];
  }

  clearMocks(): void {
    this.mockResults.clear();
    this.mockErrors.clear();
  }

  reset(): void {
    this.clear();
    this.clearMocks();
    this.handlers.clear();
  }
}

export function createMockCommandBus(): MockCommandBus {
  return new MockCommandBus();
}
