
import { Roleenum, gendereum, providerEnum } from '../user.enum';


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
 export { IUser };