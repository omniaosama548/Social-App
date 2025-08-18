import { Component, inject } from '@angular/core';
import { UsersService } from '../../core/services/users/users.service';

@Component({
  selector: 'app-uploadphoto',
  standalone: true,
  imports: [],
  templateUrl: './uploadphoto.component.html',
  styleUrl: './uploadphoto.component.scss'
})
export class UploadphotoComponent {
 userServ = inject(UsersService);
  selectedFile!: File;

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  uploadPhoto() {
    if (!this.selectedFile) {
      alert('Please select a file first!');
      return;
    }

    const formData = new FormData();
    formData.append('photo', this.selectedFile);

    this.userServ.uploadProfilePhoto(formData).subscribe({
      next: (res) => {
        alert('Photo uploaded successfully!');
        console.log(res);
        this.userServ.getLoggedUserData().subscribe(res => {
        this.userServ.userDataSubject.next(res.user)
      });
      },
      error: (err) => {
        console.error(err);
        alert('Upload failed!');
      }
    });
  }
}
