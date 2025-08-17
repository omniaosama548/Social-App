import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UsersService } from '../../core/services/users/users.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterModule,ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  userServ=inject(UsersService)
  constructor(private router: Router) {}
  registerObj=new FormGroup({
    name:new FormControl("",Validators.required),
    email:new FormControl("",Validators.required),
    password:new FormControl("",Validators.required),
    rePassword:new FormControl("",Validators.required),
    dateOfBirth:new FormControl("",Validators.required),
    gender:new FormControl("",Validators.required),
  })
 confirmRegister(){
  this.userServ.signUp(this.registerObj.value).subscribe({
    next:(response)=>{console.log(response)
      this.router.navigate(['/login'])
    },
    error:(err)=>{console.log(err)}
  })
 }
}
