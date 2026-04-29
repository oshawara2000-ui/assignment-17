import type { UpdateOptions } from "mongodb";
import { Model, Types, type CreateOptions, type ProjectionType, type QueryFilter, type QueryOptions, type UpdateQuery } from "mongoose";




abstract class dbrepo<T> {
    constructor(protected model: Model<T>) { }


    public async create({ data, options }: { data: any; options?: CreateOptions }) {
        return await this.model.create(data, options)
    }



    public async findone({ filter, projection, options }: {
        filter?: QueryFilter<T>,
        projection?: ProjectionType<T> | null | undefined,
        options?: QueryOptions<T>
    }) {
        return await this.model.findOne(filter, projection, options)
    }
    public async updateone({ filter, update, options }: {
          filter: QueryFilter<T>,
          update: UpdateQuery<T> 
          options?:UpdateOptions
    }) {
        return await this.model.updateOne(filter, update, options)
    }
    public async findbyid({ id, projection, options }: {
        id: any,
        projection?: ProjectionType<T> | null | undefined,
        options?: QueryOptions<T>
    }) {
        return await this.model.findById(id, projection, options)
    }
}


export default dbrepo