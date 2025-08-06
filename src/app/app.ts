import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [FormsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  users: any[] = [];
  name = '';
  email = '';
  isEditMode = false;
  selectedUserId: number | null = null;
 
  constructor(private http: HttpClient) {}
 
  ngOnInit() {
    this.getUsers();
  }
 
  getUsers() {
    this.http.get<any[]>('http://localhost:4000/users').subscribe((res) => {
      this.users = res;
    });
   
  }
 
  addUser() {
    if (!this.name.trim() || !this.email.trim()) return;
 
    const user = { name: this.name, email: this.email };
    this.http.post<any>('http://localhost:4000/users', user).subscribe(() => {
      this.resetForm();
      this.getUsers();
    });
  }
 
  editUser(user: any) {
    this.name = user.name;
    this.email = user.email;
    this.selectedUserId = user.id;
    this.isEditMode = true;
  }
 
  updateUser() {
    if (!this.selectedUserId || !this.name.trim() || !this.email.trim()) return;
 
    const updatedUser = { name: this.name, email: this.email };
    this.http.put<any>(`http://localhost:4000/users/${this.selectedUserId}`, updatedUser)
      .subscribe(() => {
        this.resetForm();
        this.getUsers();
      });
  }
 
  deleteUser(userId: number) {
    if (!confirm('Are you sure you want to delete this user?')) return;
 
    this.http.delete(`http://localhost:4000/users/${userId}`).subscribe(() => {
      this.getUsers();
    });
  }
 
  resetForm() {
    this.name = '';
    this.email = '';
    this.isEditMode = false;
    this.selectedUserId = null;
  }
}
