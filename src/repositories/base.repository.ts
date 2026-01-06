import { Repository, DeepPartial, FindOptionsWhere, ObjectLiteral } from "typeorm";

export abstract class BaseRepository<T extends ObjectLiteral> {
  protected readonly repository: Repository<T>;

  constructor(repository: Repository<T>) {
    this.repository = repository;
  }

  create(data: DeepPartial<T>): Promise<T> {
    const entity = this.repository.create(data);
    return this.repository.save(entity);
  }

  findAll(): Promise<T[]> {
    return this.repository.find();
  }

  async update(entity: T): Promise<T> {
    return this.repository.save(entity);
  }

  async deleteByCriteria(criteria: FindOptionsWhere<T>): Promise<boolean> {
    const result = await this.repository.delete(criteria);
    return result.affected === 1;
  }
}
