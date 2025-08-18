import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

import { jwtDecode } from 'jwt-decode';
import { UsersService } from '../../../core/services/users/users.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  userName?: string;
  token: string | null = null;
isLoggedIn: boolean = false;
  private userServ = inject(UsersService);
  constructor(private router: Router) {}

  ngOnInit(): void {
        this.userServ.isloggedIn.subscribe( {
     next:(value)=>{this.isLoggedIn = value;},
  })
this.userServ.userDataSubject.subscribe({
  next:(value)=>{this.userName=value?.name}
})

    if (this.isLoggedIn==true) {
      this.userServ.getLoggedUserData().subscribe({
        next: (response) => {
          this.userName = response?.user?.name ?? '';
        },

        error: () => {

          this.logout();
        }
      });

    }
  }

  logout(): void {
 localStorage.removeItem('Token');
  this.userServ.isloggedIn.next(false);
 this.router.navigate(['/login'])
  }
}
