import {UserRole} from '../enum/UserRole';

export interface UserDetailsDTO {
  name: string;
  password: string;
  role: UserRole;
}
