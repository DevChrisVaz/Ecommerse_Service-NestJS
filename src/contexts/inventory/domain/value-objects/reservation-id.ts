import { Identifier } from '../../../../shared/domain/identifier';

export class ReservationId extends Identifier {
  private constructor(value: string) {
    super(value);
  }

  static create(value: string): ReservationId {
    return new ReservationId(value);
  }

  static generate(): ReservationId {
    return new ReservationId(Identifier.generateUUID());
  }
}
