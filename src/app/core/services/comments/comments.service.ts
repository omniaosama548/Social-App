import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class CommentsService {

  constructor(private http:HttpClient) { }
  createComment(data:any):Observable<any>{
    return this.http.post(`${environment.baseUrl}comments`,data)
  }
  getPostComments(id:string):Observable<any>{
    return this.http.get(`${environment.baseUrl}posts/${id}/comments`)
  }
  updateComment(id:string,data:any):Observable<any>{
    return this.http.put(`${environment.baseUrl}comments/${id}`,data)
  }
  deleteComment(id:string):Observable<any>{
    return this.http.delete(`${environment.baseUrl}comments/${id}`)
  }
}
