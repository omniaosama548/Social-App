import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsersService } from '../../core/services/users/users.service';
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule,RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
   constructor(private router: Router) {}

userServ=inject(UsersService)
loginObj=new FormGroup({
  email:new FormControl('',Validators.required),
  password:new FormControl('',Validators.required)
})

confirmLogin(){
  this.userServ.signIn(this.loginObj.value).subscribe({
    next:(response)=>{
      console.log(response)
      localStorage.setItem("Token",response.token)
      this.router.navigate(['/timeline'])
    },error:(error)=>{console.log(error)}
  })
}
}
