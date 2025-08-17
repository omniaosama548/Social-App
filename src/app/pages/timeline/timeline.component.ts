import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../core/services/posts/posts.service';
import { IPost } from '../../core/interfaces/ipost';
import { DatePipe } from '@angular/common';
import { CommentComponent } from '../../shared/components/comment/comment.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [DatePipe,CommentComponent,FormsModule],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.scss'
})
export class TimelineComponent implements OnInit{
  token=localStorage.getItem('Token');
  postServ=inject(PostsService);
  postRes:IPost[]=[]
  savedInput:string=''
  savedImg:any;
  savesImage(e:any){
let fileImg=e.target as HTMLInputElement
this.savedImg=fileImg.files![0]
  }
  submitCreatePost(){
    let data=new FormData();
    data.append('body',this.savedInput)
    data.append('image',this.savedImg)
    this.postServ.createPost(data).subscribe({
      next:(response)=>{console.log(response)

        this.postServ.getAllPosts().subscribe({
          next:(response)=>{
    
this.postRes = response.posts.slice(-30).reverse();

      console.log(response.posts)
       this.closeModal();
    }
        })
      },
      error:(err)=>{console.log(err)}
    })
  }
ngOnInit(): void {
  this.postServ.getAllPosts().subscribe({
    next:(response)=>{
      this.postRes=response.posts.slice(-30)
      console.log(response.posts)
    }
  })
}
isModalOpen = false;

openModal() {
  this.isModalOpen = true;
}

closeModal() {
  this.isModalOpen = false;
}

}
