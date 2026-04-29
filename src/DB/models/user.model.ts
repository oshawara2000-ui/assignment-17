import { Schema, model, connect, type HydratedDocument } from 'mongoose';
import { GenderEnum, ProviderEnum, RoleEnum } from '../../common/enums/user.enums.js';



export interface IUser {
    username: string;
    email: string;
    password: string;
    confirmEmail: boolean;
    gender: GenderEnum;
    provider: ProviderEnum;
    role: RoleEnum;
    phone: string;
    profilepicture: string;
    coverpictures: string[];
    changecredittime: Date;
    age: number;

}

export type IHuser=HydratedDocument<IUser>

const userSchema = new Schema<IUser>({
    username: {
        type:String,required:true
    },
    email: {
        type:String,required:true
    },
    password: {
        type:String,required:function():boolean{
            return this.provider == ProviderEnum.system
        }
    },
    confirmEmail: {
        type:Boolean ,
        default:false},
    gender: {
        type:Number,
        enum:GenderEnum,
        default:GenderEnum.male
    },
    provider: {
        type:Number,
        enum:ProviderEnum,
        default:ProviderEnum.system
    },
    role:  {
        type:Number,
        enum:RoleEnum,
        default:RoleEnum.user
    },
    phone: String,
    profilepicture: String,
    coverpictures: String,
    changecredittime: Date,
    age: Number
},{
    timestamps:true
});


const usermodel = model<IUser>('User', userSchema);

export default usermodel