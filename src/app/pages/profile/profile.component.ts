import { Component, inject, OnInit } from '@angular/core';
import { Iuser } from '../../core/interfaces/iuser';
import { UsersService } from '../../core/services/users/users.service';
import { RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterOutlet,DatePipe, CommonModule,RouterModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit{
userServ=inject(UsersService)
Profile: Iuser |null=null;

ngOnInit(): void {
  this.userServ.userData$.subscribe(user => {
      this.Profile = user;
    });
  this.userServ.getLoggedUserData().subscribe({
    next:(response)=>{console.log(response.user)
      this.Profile=response.user
      this.userServ.setUserData(response.user);
    }
  })

  }
}
