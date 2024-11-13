import {Injectable} from '@angular/core';
import {CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router} from '@angular/router';

import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {UserDTO} from './DTO/userDTO.dto';
import {UserService} from './services/user.service';
import {UserRole} from './enum/UserRole';
import {of} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private userService: UserService, private router: Router) {
  }


  canActivate(): Observable<boolean> {
    const idString = localStorage.getItem('id');
    if (idString!=null) {
      const id = +idString;
      if (id!=null) {
        return this.userService.getUserById(id).pipe(
          map((response: UserDTO) => {
            if (response.role === UserRole.ADMIN) {
              return true;
            } else {
              return false;
            }
          })
        );
      }
      else {
        return of(false);
      }
    } else {
      return of(false);
    }
  }

}
