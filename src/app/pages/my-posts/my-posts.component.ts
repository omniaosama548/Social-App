import { CommonModule, DatePipe } from '@angular/common';
import { IPost } from '../../core/interfaces/ipost';
import { PostsService } from './../../core/services/posts/posts.service';
import { Component, inject, OnInit } from '@angular/core';
import { CommentComponent } from '../../shared/components/comment/comment.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-my-posts',
  standalone: true,
  imports: [CommentComponent,DatePipe,CommonModule ,FormsModule],
  templateUrl: './my-posts.component.html',
  styleUrl: './my-posts.component.scss'
})
export class MyPostsComponent implements OnInit {
myPosts:IPost[]=[]
ngOnInit(): void {
  this.postServ.getMyPosts().subscribe({
    next:(response)=>{
      console.log(response.posts)
      this.myPosts=response.posts
    },error:(err)=>{console.log(err)}
  })
}
postServ=inject(PostsService)
openMenuId: string | null = null;

toggleMenu(postId: string) {
  this.openMenuId = this.openMenuId === postId ? null : postId;
}
isModalOpen = false;

openModal() {
  this.isModalOpen = true;
}

closeModal() {
  this.isModalOpen = false;
}

selectedPost: any = null;

onUpdate(post: any) {
  this.selectedPost = { ...post };
}

submitUpdate(form: any, fileInput: HTMLInputElement) {
  const formData = new FormData();
  formData.append('body', form.value.body);

  if (fileInput.files && fileInput.files[0]) {
    formData.append('image', fileInput.files[0]);
  }

  this.postServ.updatePost(this.selectedPost._id, formData).subscribe({
    next: (res) => {
      console.log('Updated ✅', res);
      this.selectedPost = null;
          this.postServ.getMyPosts().subscribe({
    next:(response)=>{

      this.myPosts=response.posts
    },error:(err)=>{console.log(err)}
  })
    },
    error: (err) => console.error('Update error ', err)
  });
}
previewUrl: string | ArrayBuffer | null |undefined= null;

previewImage(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = (e) => this.previewUrl = e.target?.result;
    reader.readAsDataURL(input.files[0]);
  }
}

onDelete(postId: string) {
  console.log("Delete post:", postId);
  this.postServ.deletePost(postId).subscribe({
    next:(response)=>{console.log(response)
      this.postServ.getMyPosts().subscribe({
    next:(response)=>{

      this.myPosts=response.posts
    },error:(err)=>{console.log(err)}
  })
    }
  })
}

}
