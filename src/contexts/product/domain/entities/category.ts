import { Entity } from '../../../../shared/domain/entity';
import { CategoryId } from '../value-objects';

interface CategoryProps {
  name: string;
  slug: string;
  description: string | null;
  parentId: CategoryId | null;
  path: string;
  level: number;
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Product category entity - supports hierarchical categorization.
 */
export class Category extends Entity<CategoryId> {
  private _name: string;
  private _slug: string;
  private _description: string | null;
  private _parentId: CategoryId | null;
  private _path: string;
  private _level: number;
  private _isActive: boolean;
  private _sortOrder: number;
  private _createdAt: Date;
  private _updatedAt: Date;

  private constructor(id: CategoryId, props: CategoryProps) {
    super(id);
    this._name = props.name;
    this._slug = props.slug;
    this._description = props.description;
    this._parentId = props.parentId;
    this._path = props.path;
    this._level = props.level;
    this._isActive = props.isActive;
    this._sortOrder = props.sortOrder;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  static create(params: {
    id?: CategoryId;
    name: string;
    slug?: string;
    description?: string;
    parentId?: CategoryId;
    parentPath?: string;
    sortOrder?: number;
  }): Category {
    const id = params.id ?? CategoryId.generate();
    const now = new Date();

    const slug = params.slug ?? Category.generateSlug(params.name);
    const level = params.parentPath
      ? params.parentPath.split('/').filter(Boolean).length + 1
      : 0;
    const path = params.parentPath
      ? `${params.parentPath}/${id.value}`
      : `/${id.value}`;

    return new Category(id, {
      name: params.name,
      slug,
      description: params.description ?? null,
      parentId: params.parentId ?? null,
      path,
      level,
      isActive: true,
      sortOrder: params.sortOrder ?? 0,
      createdAt: now,
      updatedAt: now,
    });
  }

  static reconstitute(id: CategoryId, props: CategoryProps): Category {
    return new Category(id, props);
  }

  private static generateSlug(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  // Getters
  get name(): string {
    return this._name;
  }

  get slug(): string {
    return this._slug;
  }

  get description(): string | null {
    return this._description;
  }

  get parentId(): CategoryId | null {
    return this._parentId;
  }

  get path(): string {
    return this._path;
  }

  get level(): number {
    return this._level;
  }

  get isActive(): boolean {
    return this._isActive;
  }

  get sortOrder(): number {
    return this._sortOrder;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  get isRoot(): boolean {
    return this._parentId === null;
  }

  // Commands
  updateDetails(params: { name?: string; description?: string }): void {
    if (params.name !== undefined) {
      this._name = params.name;
      this._slug = Category.generateSlug(params.name);
    }
    if (params.description !== undefined) {
      this._description = params.description || null;
    }
    this._updatedAt = new Date();
  }

  activate(): void {
    this._isActive = true;
    this._updatedAt = new Date();
  }

  deactivate(): void {
    this._isActive = false;
    this._updatedAt = new Date();
  }

  updateSortOrder(order: number): void {
    this._sortOrder = order;
    this._updatedAt = new Date();
  }

  /**
   * Check if this category is an ancestor of another.
   */
  isAncestorOf(otherPath: string): boolean {
    return otherPath.startsWith(this._path + '/');
  }

  /**
   * Check if this category is a descendant of another.
   */
  isDescendantOf(otherPath: string): boolean {
    return this._path.startsWith(otherPath + '/');
  }

  toJSON(): Record<string, unknown> {
    return {
      id: this.id.value,
      name: this._name,
      slug: this._slug,
      description: this._description,
      parentId: this._parentId?.value ?? null,
      path: this._path,
      level: this._level,
      isActive: this._isActive,
      sortOrder: this._sortOrder,
      createdAt: this._createdAt.toISOString(),
      updatedAt: this._updatedAt.toISOString(),
    };
  }
}
