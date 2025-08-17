import { CommonModule, DatePipe } from '@angular/common';
import { IComment } from '../../../core/interfaces/icomment';
import { CommentsService } from '../../../core/services/comments/comments.service';
import { Comment } from './../../../core/interfaces/ipost';
import { Component, inject, input, Input, InputSignal, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, FormBuilder, FormsModule } from '@angular/forms';
@Component({
  selector: 'app-comment',
  standalone: true,
  imports: [DatePipe,ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './comment.component.html',
  styleUrl: './comment.component.scss'
})
export class CommentComponent implements OnInit{


PostId: InputSignal<string> = input.required();

Comments:IComment[]=[]
CommentServ=inject(CommentsService)
private readonly formBuilder=inject(FormBuilder)
createCommentForm !:FormGroup
ngOnInit(){
  this.CommentServ.getPostComments(this.PostId()).subscribe({
    next:(response)=>{console.log(response)
      this.Comments=response.comments;
    },
    error:(error)=>{console.log(error)}
  })
  this.createCommentForm=this.formBuilder.group({
    content:[null,[Validators.required]],
    post:[this.PostId(),[Validators.required]]
  })
}
//add comment

addComment(){
  this.CommentServ.createComment(this.createCommentForm.value).subscribe({
    next:(response)=>{
      console.log(response)
      this.Comments=response.comments
    },error:(error)=>{console.log(error)}
  })
}
openCommentMenuId: string | null = null;
selectedComment: any = null;

toggleCommentMenu(commentId: string) {
  this.openCommentMenuId = this.openCommentMenuId === commentId ? null : commentId;
}

onUpdateComment(comment: any) {
  this.selectedComment = { ...comment };
  this.openCommentMenuId = null;
}

onDeleteComment(commentId: string) {
  this.CommentServ.deleteComment(commentId).subscribe({
    next: () => {
      console.log('Comment deleted ✅');
      this.Comments = this.Comments.filter(c => c._id !== commentId);
      this.openCommentMenuId = null;
    },
    error: (err) => console.error('Delete error ❌', err)
  });
}
submitUpdateComment() {
  this.CommentServ.updateComment(this.selectedComment._id, { content: this.selectedComment.content })
    .subscribe({
      next: (res) => {
        console.log('Comment updated ✅', res);
        // تحديث الليستة
        this.Comments = this.Comments.map(c =>
          c._id === this.selectedComment._id ? res.data : c
        );
        this.selectedComment = null;
      },
      error: (err) => console.error('Update error ❌', err)
    });
}

}
