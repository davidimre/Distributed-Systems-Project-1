import {UserRole} from '../enum/UserRole';
export interface UserDTO {
  id: number;
  name: string;
  role: UserRole;
}
