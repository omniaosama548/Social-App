import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsersService } from '../../core/services/users/users.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-changepassword',
  standalone: true,
  imports: [ReactiveFormsModule,RouterModule],
  templateUrl: './changepassword.component.html',
  styleUrl: './changepassword.component.scss'
})
export class ChangepasswordComponent {
  constructor(private router: Router) {}
 private fb = inject(FormBuilder);
  private userServ = inject(UsersService);

  changePasswordForm = this.fb.group({
    password: ['', Validators.required],
    newPassword: ['', [Validators.required, Validators.minLength(6)]],

  });

  changePassword() {
    if (this.changePasswordForm.invalid) {
      alert('Please fill all fields correctly.');
      return;
    }

    this.userServ.changePassword(this.changePasswordForm.value).subscribe({
      next: () => {
        alert('Password changed successfully!');
        localStorage.removeItem("Token")
        this.router.navigate(['/login'])
        this.changePasswordForm.reset();
      },
      error: (err) => {
        alert(err.error?.message || 'Failed to change password.');
      }
    });
  }
}
