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
export class NavbarComponent implements OnInit{

userName: string | undefined;
userServ=inject(UsersService)
ngOnInit(): void {
  this.userServ.getLoggedUserData().subscribe({
    next:(response)=>{console.log(response.user)
      this.userName=response.user.name
    }
  })

  }

}
