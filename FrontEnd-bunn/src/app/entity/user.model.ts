import {UserRole} from '../enum/UserRole';

export interface Userr {
  id: number;
  name: string;
  password: string;
  role: UserRole;
}
