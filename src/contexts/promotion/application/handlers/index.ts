import { Injectable } from '@nestjs/common';
import {
  CommandHandler,
  CommandHandlerFor,
  QueryHandler,
  QueryHandlerFor,
} from '../../../../shared/application';
import { EventBus, UnitOfWork } from '../../../../shared/application';
import { EntityNotFoundError } from '../../../../shared/domain/errors';
import { Promotion } from '../../domain/entities';
import { PromotionRepository } from '../../domain/repositories';
import {
  PromotionId,
  PromotionCode,
  DiscountValue,
  DiscountType,
  PromotionRule,
  RuleType,
} from '../../domain/value-objects';
import { PromotionEvaluationService } from '../../domain/services';
import {
  CreatePromotionCommand,
  ActivatePromotionCommand,
  PausePromotionCommand,
  RecordPromotionUsageCommand,
  UpdatePromotionCommand,
  AddPromotionRuleCommand,
  DeletePromotionCommand,
} from '../commands';
import {
  GetPromotionQuery,
  GetPromotionByCodeQuery,
  ListActivePromotionsQuery,
  ValidatePromotionCodeQuery,
  GetApplicablePromotionsQuery,
} from '../queries';
import {
  PromotionResponseDto,
  ApplicablePromotionResponseDto,
  mapPromotionToResponseDto,
} from '../../infrastructure/api/dto';

// Command Handlers

@Injectable()
@CommandHandlerFor(CreatePromotionCommand)
export class CreatePromotionHandler implements CommandHandler<
  CreatePromotionCommand,
  string
> {
  constructor(
    private readonly repository: PromotionRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreatePromotionCommand): Promise<string> {
    // Create discount value based on type
    let discount: DiscountValue;
    switch (command.discountType) {
      case DiscountType.PERCENTAGE:
        discount = DiscountValue.percentage(
          command.discountAmount,
          command.discountMaxAmount,
        );
        break;
      case DiscountType.FIXED_AMOUNT:
        if (!command.discountCurrency) {
          throw new Error('Currency is required for fixed amount discount');
        }
        discount = DiscountValue.fixedAmount(
          command.discountAmount,
          command.discountCurrency,
        );
        break;
      case DiscountType.BOGO:
        discount = DiscountValue.buyOneGetOne();
        break;
      case DiscountType.FREE_SHIPPING:
        discount = DiscountValue.freeShipping();
        break;
      default:
        throw new Error(
          `Unknown discount type: ${String(command.discountType)}`,
        );
    }

    const promotion = Promotion.create({
      code: command.code,
      name: command.name,
      description: command.description,
      discount,
      startDate: command.startDate,
      endDate: command.endDate,
      totalLimit: command.totalLimit,
      perCustomerLimit: command.perCustomerLimit,
      stackable: command.stackable,
      priority: command.priority,
    });

    // Add rules if provided
    if (command.rules) {
      for (const ruleInput of command.rules) {
        const rule = this.createRule(ruleInput.type, ruleInput.value);
        promotion.addRule(rule);
      }
    }

    await this.unitOfWork.transaction(async () => {
      await this.repository.save(promotion);
      for (const event of promotion.domainEvents) {
        await this.eventBus.publish(event);
      }
      promotion.clearDomainEvents();
    });

    return promotion.id.value;
  }

  private createRule(type: RuleType, value: unknown): PromotionRule {
    switch (type) {
      case RuleType.MINIMUM_AMOUNT: {
        const { amount, currency } = value as {
          amount: number;
          currency: string;
        };
        return PromotionRule.minimumAmount(amount, currency);
      }
      case RuleType.MINIMUM_QUANTITY:
        return PromotionRule.minimumQuantity(value as number);
      case RuleType.SPECIFIC_PRODUCTS:
        return PromotionRule.specificProducts(value as string[]);
      case RuleType.SPECIFIC_CATEGORIES:
        return PromotionRule.specificCategories(value as string[]);
      case RuleType.CUSTOMER_SEGMENT:
        return PromotionRule.customerSegment(value as string[]);
      case RuleType.FIRST_ORDER:
        return PromotionRule.firstOrderOnly();
      case RuleType.DATE_RANGE: {
        const { startDate, endDate } = value as {
          startDate: string;
          endDate: string;
        };
        return PromotionRule.dateRange(new Date(startDate), new Date(endDate));
      }
      default:
        throw new Error(`Unknown rule type: ${String(type)}`);
    }
  }
}

@Injectable()
@CommandHandlerFor(ActivatePromotionCommand)
export class ActivatePromotionHandler implements CommandHandler<
  ActivatePromotionCommand,
  void
> {
  constructor(
    private readonly repository: PromotionRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: ActivatePromotionCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const promotion = await this.repository.findById(
        PromotionId.create(command.promotionId),
      );
      if (!promotion) {
        throw new EntityNotFoundError('Promotion', command.promotionId);
      }

      promotion.activate();
      await this.repository.save(promotion);

      for (const event of promotion.domainEvents) {
        await this.eventBus.publish(event);
      }
      promotion.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(PausePromotionCommand)
export class PausePromotionHandler implements CommandHandler<
  PausePromotionCommand,
  void
> {
  constructor(
    private readonly repository: PromotionRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: PausePromotionCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const promotion = await this.repository.findById(
        PromotionId.create(command.promotionId),
      );
      if (!promotion) {
        throw new EntityNotFoundError('Promotion', command.promotionId);
      }

      promotion.pause(command.reason);
      await this.repository.save(promotion);

      for (const event of promotion.domainEvents) {
        await this.eventBus.publish(event);
      }
      promotion.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(RecordPromotionUsageCommand)
export class RecordPromotionUsageHandler implements CommandHandler<
  RecordPromotionUsageCommand,
  void
> {
  constructor(
    private readonly repository: PromotionRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: RecordPromotionUsageCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const promotion = await this.repository.findById(
        PromotionId.create(command.promotionId),
      );
      if (!promotion) {
        throw new EntityNotFoundError('Promotion', command.promotionId);
      }

      promotion.recordUsage(
        command.orderId,
        command.customerId,
        command.discountAmount,
        command.currency,
      );
      await this.repository.save(promotion);

      for (const event of promotion.domainEvents) {
        await this.eventBus.publish(event);
      }
      promotion.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(UpdatePromotionCommand)
export class UpdatePromotionHandler implements CommandHandler<
  UpdatePromotionCommand,
  void
> {
  constructor(
    private readonly repository: PromotionRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: UpdatePromotionCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const promotion = await this.repository.findById(
        PromotionId.create(command.promotionId),
      );
      if (!promotion) {
        throw new EntityNotFoundError('Promotion', command.promotionId);
      }

      promotion.updateDetails({
        name: command.name,
        description: command.description,
        priority: command.priority,
      });
      await this.repository.save(promotion);

      for (const event of promotion.domainEvents) {
        await this.eventBus.publish(event);
      }
      promotion.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(AddPromotionRuleCommand)
export class AddPromotionRuleHandler implements CommandHandler<
  AddPromotionRuleCommand,
  void
> {
  constructor(
    private readonly repository: PromotionRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: AddPromotionRuleCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const promotion = await this.repository.findById(
        PromotionId.create(command.promotionId),
      );
      if (!promotion) {
        throw new EntityNotFoundError('Promotion', command.promotionId);
      }

      const rule = this.createRule(command.rule.type, command.rule.value);
      promotion.addRule(rule);
      await this.repository.save(promotion);

      for (const event of promotion.domainEvents) {
        await this.eventBus.publish(event);
      }
      promotion.clearDomainEvents();
    });
  }

  private createRule(type: RuleType, value: unknown): PromotionRule {
    switch (type) {
      case RuleType.MINIMUM_AMOUNT: {
        const { amount, currency } = value as {
          amount: number;
          currency: string;
        };
        return PromotionRule.minimumAmount(amount, currency);
      }
      case RuleType.MINIMUM_QUANTITY:
        return PromotionRule.minimumQuantity(value as number);
      case RuleType.SPECIFIC_PRODUCTS:
        return PromotionRule.specificProducts(value as string[]);
      case RuleType.SPECIFIC_CATEGORIES:
        return PromotionRule.specificCategories(value as string[]);
      case RuleType.CUSTOMER_SEGMENT:
        return PromotionRule.customerSegment(value as string[]);
      case RuleType.FIRST_ORDER:
        return PromotionRule.firstOrderOnly();
      case RuleType.DATE_RANGE: {
        const { startDate, endDate } = value as {
          startDate: string;
          endDate: string;
        };
        return PromotionRule.dateRange(new Date(startDate), new Date(endDate));
      }
      default:
        throw new Error(`Unknown rule type: ${String(type)}`);
    }
  }
}

@Injectable()
@CommandHandlerFor(DeletePromotionCommand)
export class DeletePromotionHandler implements CommandHandler<
  DeletePromotionCommand,
  void
> {
  constructor(
    private readonly repository: PromotionRepository,
    private readonly unitOfWork: UnitOfWork,
  ) {}

  async execute(command: DeletePromotionCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const promotion = await this.repository.findById(
        PromotionId.create(command.promotionId),
      );
      if (!promotion) {
        throw new EntityNotFoundError('Promotion', command.promotionId);
      }

      await this.repository.delete(PromotionId.create(command.promotionId));
    });
  }
}

// Query Handlers

@Injectable()
@QueryHandlerFor(GetPromotionQuery)
export class GetPromotionHandler implements QueryHandler<
  GetPromotionQuery,
  PromotionResponseDto | null
> {
  constructor(private readonly repository: PromotionRepository) {}

  async execute(
    query: GetPromotionQuery,
  ): Promise<PromotionResponseDto | null> {
    const promotion = await this.repository.findById(
      PromotionId.create(query.promotionId),
    );
    if (!promotion) {
      return null;
    }
    return mapPromotionToResponseDto(promotion);
  }
}

@Injectable()
@QueryHandlerFor(GetPromotionByCodeQuery)
export class GetPromotionByCodeHandler implements QueryHandler<
  GetPromotionByCodeQuery,
  PromotionResponseDto | null
> {
  constructor(private readonly repository: PromotionRepository) {}

  async execute(
    query: GetPromotionByCodeQuery,
  ): Promise<PromotionResponseDto | null> {
    const promotion = await this.repository.findByCode(
      PromotionCode.create(query.code),
    );
    if (!promotion) {
      return null;
    }
    return mapPromotionToResponseDto(promotion);
  }
}

@Injectable()
@QueryHandlerFor(ListActivePromotionsQuery)
export class ListActivePromotionsHandler implements QueryHandler<
  ListActivePromotionsQuery,
  PromotionResponseDto[]
> {
  constructor(private readonly repository: PromotionRepository) {}

  async execute(): Promise<PromotionResponseDto[]> {
    const promotions = await this.repository.findActive();
    return promotions.map(mapPromotionToResponseDto);
  }
}

@Injectable()
@QueryHandlerFor(ValidatePromotionCodeQuery)
export class ValidatePromotionCodeHandler implements QueryHandler<
  ValidatePromotionCodeQuery,
  { valid: boolean; discountAmount?: number; error?: string }
> {
  constructor(
    private readonly repository: PromotionRepository,
    private readonly evaluationService: PromotionEvaluationService,
  ) {}

  async execute(
    query: ValidatePromotionCodeQuery,
  ): Promise<{ valid: boolean; discountAmount?: number; error?: string }> {
    const promotion = await this.repository.findByCode(
      PromotionCode.create(query.code),
    );
    return this.evaluationService.validatePromotionCode(
      promotion,
      query.cartItems,
      query.customerId,
      {
        isFirstOrder: query.isFirstOrder,
        customerSegmentIds: query.customerSegmentIds,
      },
    );
  }
}

@Injectable()
@QueryHandlerFor(GetApplicablePromotionsQuery)
export class GetApplicablePromotionsHandler implements QueryHandler<
  GetApplicablePromotionsQuery,
  ApplicablePromotionResponseDto[]
> {
  constructor(
    private readonly repository: PromotionRepository,
    private readonly evaluationService: PromotionEvaluationService,
  ) {}

  async execute(
    query: GetApplicablePromotionsQuery,
  ): Promise<ApplicablePromotionResponseDto[]> {
    const activePromotions = await this.repository.findActive();
    return this.evaluationService.findApplicablePromotions(
      activePromotions,
      query.cartItems,
      query.customerId,
      {
        isFirstOrder: query.isFirstOrder,
        customerSegmentIds: query.customerSegmentIds,
      },
    );
  }
}

// Export arrays for module registration
export const PromotionCommandHandlers = [
  CreatePromotionHandler,
  ActivatePromotionHandler,
  PausePromotionHandler,
  RecordPromotionUsageHandler,
  UpdatePromotionHandler,
  AddPromotionRuleHandler,
  DeletePromotionHandler,
];

export const PromotionQueryHandlers = [
  GetPromotionHandler,
  GetPromotionByCodeHandler,
  ListActivePromotionsHandler,
  ValidatePromotionCodeHandler,
  GetApplicablePromotionsHandler,
];
