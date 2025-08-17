import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class PostsService {

  constructor(private http:HttpClient) { }
  createPost(data:any):Observable<any>{
    return this.http.post(`${environment.baseUrl}posts`,data)
  }
  getNewPosts():Observable<any>{
    return this.http.get(`${environment.baseUrl}posts?page=146`)
  }
  getAllPosts():Observable<any>{
    return this.http.get(`${environment.baseUrl}posts`)
  }
   getMyPosts():Observable<any>{
    return this.http.get(`${environment.baseUrl}users/664bcf3e33da217c4af21f00/posts`)
  }
   getSinglePost(id:string):Observable<any>{
    return this.http.get(`${environment.baseUrl}posts/${id}`)
  }
   updatePost(id:string,data:any):Observable<any>{
    return this.http.put(`${environment.baseUrl}posts/${id}`,data)
  }
   deletePost(id:string):Observable<any>{
    return this.http.delete(`${environment.baseUrl}posts/${id}`)
  }
}
