import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserService } from '../service/user';
import { User } from '../models/user';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-user-table',
  imports: [CommonModule, FormsModule],
  templateUrl: './user-table.html',
  styleUrl: './user-table.scss'
})

export class UserTable implements OnInit {

  users: User[] = [];

  constructor(private userService: UserService) { }

  ngOnInit(): void {

    this.userService.getUsers().subscribe({

      next: (data) => {
        this.users = data;
        console.log(this.users);
      },

      error: (error) => {
        console.log('Error fetching users', error);
      }

    });

  }
  searchText: string = '';

  get filteredUsers(): User[] {
    return this.users.filter(user =>
      user.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

}