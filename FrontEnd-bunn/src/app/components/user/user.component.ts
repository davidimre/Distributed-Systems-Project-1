import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { Userr } from '../../entity/user.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {LoginService} from '../../services/login.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {
  users: Userr[] = [];
  createUserForm: FormGroup;
  updateUserForm: FormGroup;
  isUpdating = false;
  selectedUserId: number | null = null;

  constructor(private userService: UserService, private fb: FormBuilder, public log:LoginService) {

    this.createUserForm = this.fb.group({
      name: ['', Validators.required],
      password: ['', Validators.required],
      role: ['', Validators.required]
    });


    this.updateUserForm = this.fb.group({
      name: ['', Validators.required],
      password: ['', Validators.required],
      role: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.getUsers();
  }


  getUsers(): void {
    this.userService.getUsers().subscribe(users => {
      this.users = users;
    });
  }


  createUser(): void {
    if (this.createUserForm.valid) {
      this.userService.insertUser(this.createUserForm.value).subscribe(() => {
        this.getUsers();
        this.createUserForm.reset();
      });
    }
  }


  prepareUpdateUser(user: Userr): void {
    this.isUpdating = true;
    this.selectedUserId = user.id;
    this.updateUserForm.setValue({
      name: user.name,
      password: '',
      role: user.role
    });
  }


  updateUser(): void {
    if (this.selectedUserId !== null && this.updateUserForm.valid) {
      this.userService.updateUser(this.selectedUserId, this.updateUserForm.value).subscribe(() => {
        this.getUsers();
        this.cancelUpdate();
      });
    }
  }


  cancelUpdate(): void {
    this.isUpdating = false;
    this.selectedUserId = null;
    this.updateUserForm.reset();
  }


  deleteUser(userId: number): void {
    this.userService.deleteUser(userId).subscribe(() => {
      this.getUsers();
    });
  }
}
