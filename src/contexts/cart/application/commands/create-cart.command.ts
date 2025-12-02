import { BaseCommand } from '../../../../shared/application';

export class CreateCartCommand extends BaseCommand {
  constructor(
    public readonly sessionId: string,
    public readonly customerId?: string,
    public readonly currency?: string,
  ) {
    super();
  }
}
