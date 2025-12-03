import { Promotion } from '../entities/promotion';
import { PromotionId, PromotionCode, PromotionStatus } from '../value-objects';

export abstract class PromotionRepository {
  abstract save(promotion: Promotion): Promise<void>;
  abstract findById(id: PromotionId): Promise<Promotion | null>;
  abstract findByCode(code: PromotionCode): Promise<Promotion | null>;
  abstract findActive(): Promise<Promotion[]>;
  abstract findByStatus(status: PromotionStatus): Promise<Promotion[]>;
  abstract findExpiredActive(): Promise<Promotion[]>;
  abstract delete(id: PromotionId): Promise<void>;
}
