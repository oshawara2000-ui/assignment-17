import { Model, Types } from "mongoose";
class dbrepo {
    model;
    constructor(model) {
        this.model = model;
    }
    async create({ data, options }) {
        return await this.model.create(data, options);
    }
    async findone({ filter, projection, options }) {
        return await this.model.findOne(filter, projection, options);
    }
    async updateone({ filter, update, options }) {
        return await this.model.updateOne(filter, update, options);
    }
    async findbyid({ id, projection, options }) {
        return await this.model.findById(id, projection, options);
    }
}
export default dbrepo;
