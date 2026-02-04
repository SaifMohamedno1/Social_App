import mongoose from 'mongoose';
import { Schema } from 'mongoose';
import { gendereum, providerEnum, Roleenum , IUser  } from '../../common';

interface IUser {
  firstName: string;
  lastName: string;
  email: string;
  isVerified?: boolean;
  password: string;
  role?: Roleenum;
  gender: gendereum;
  DOB: Date;
  profileImage?: string;
  coverimage?: string;
  provider: providerEnum;
  googleId?: string;
  phoneNmber?: string;

}
const userSchema = new Schema<IUser>({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
    minLength: [4, 'Last name must be at least 4 characters long']
  },
  email: {
    type: String,
    required: true,
    index: {
      unique: true,
      name: 'idx_email_unique'
    },
    
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
    default: 'male'
  },
  DOB:Date,
  profileImage: {
    type: String,
  },
  coverimage: {
    type: String,
  },
provider:{ 
    type: String,
    enum: ['local', 'google', 'facebook'],
    default: 'google'
},
googleId: String,
phoneNmber: String,
})
const UserModel = mongoose.model<IUser>('User', userSchema);
 export {UserModel}