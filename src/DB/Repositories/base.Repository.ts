import { FilterQuery, Model, ProjectionType, QueryOptions, UpdateQuery } from "mongoose";

export abstract class BaseRepository<T> {
  protected constructor(private readonly model: Model<T>) {}

  // 🟢 إنشاء مستند جديد
  async createNewDocument(document: Partial<T>): Promise<T> {
    return await this.model.create(document);
  }

  // 🟣 إيجاد مستند واحد حسب الفلتر
  async findOneDocument(
    filters: FilterQuery<T>,
    projection?: ProjectionType<T>,
    options?: QueryOptions<T>
  ): Promise<T | null> {
    return await this.model.findOne(filters, projection, options);
  }

  // 🔵 إيجاد مستند بالـ ID
  async findDocumentById(id: string): Promise<T | null> {
    return await this.model.findById(id);
  }

  // 🟡 تحديث مستند واحد
  async updateOneDocument(filters: FilterQuery<T>, update: UpdateQuery<T>): Promise<T | null> {
    return await this.model.findOneAndUpdate(filters, update, { new: true });
  }
}
  // 🟠 تحديث مستندات متعددة
