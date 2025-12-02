/**
 * Marker interface for commands.
 * Commands represent intent to change the system state.
 */
export interface Command {
  readonly _type: 'Command';
}

/**
 * Base class for commands with common functionality.
 */
export abstract class BaseCommand implements Command {
  readonly _type = 'Command' as const;
  readonly timestamp: Date;
  readonly correlationId?: string;

  constructor(correlationId?: string) {
    this.timestamp = new Date();
    this.correlationId = correlationId;
  }
}

/**
 * Type helper to extract the result type from a command.
 */
export type CommandResult<C extends Command> = C extends {
  _resultType: infer R;
}
  ? R
  : void;
