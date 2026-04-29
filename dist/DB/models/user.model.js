import { Schema, model, connect } from 'mongoose';
import { GenderEnum, ProviderEnum, RoleEnum } from '../../common/enums/user.enums.js';
const userSchema = new Schema({
    username: {
        type: String, required: true
    },
    email: {
        type: String, required: true
    },
    password: {
        type: String, required: function () {
            return this.provider == ProviderEnum.system;
        }
    },
    confirmEmail: {
        type: Boolean,
        default: false
    },
    gender: {
        type: Number,
        enum: GenderEnum,
        default: GenderEnum.male
    },
    provider: {
        type: Number,
        enum: ProviderEnum,
        default: ProviderEnum.system
    },
    role: {
        type: Number,
        enum: RoleEnum,
        default: RoleEnum.user
    },
    phone: String,
    profilepicture: String,
    coverpictures: String,
    changecredittime: Date,
    age: Number
}, {
    timestamps: true
});
const usermodel = model('User', userSchema);
export default usermodel;
