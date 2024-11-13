import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Userr } from '../entity/user.model';
import { UserDetailsDTO } from '../DTO/userDetails.dto';
import {UserDTO} from '../DTO/userDTO.dto';


@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:8080/user';

  constructor(private http: HttpClient) { }

  // GET: Retrieve a list of users
  getUsers(): Observable<Userr[]> {
    return this.http.get<Userr[]>(`${this.apiUrl}`);
  }


  // GET: Retrieve a single user by ID
  getUserById(id: number): Observable<UserDTO> {
    return this.http.get<UserDTO>(`${this.apiUrl}/${id}`);
  }

  // POST: Insert a new user
  insertUser(user: UserDetailsDTO): Observable<number> {
    return this.http.post<number>(`${this.apiUrl}`, user);
  }

  // PUT: Update an existing user by ID
  updateUser(id: number, user: UserDetailsDTO): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, user);
  }

  // DELETE: Remove a user by ID
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
