import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Iuser } from '../../interfaces/iuser';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private http:HttpClient, private router: Router) {}
  isloggedIn=new BehaviorSubject<boolean>(localStorage.getItem('Token') ? true : false);
 userDataSubject = new BehaviorSubject<Iuser | null>(null);
    
  signUp(data:any):Observable<any>{
    return this.http.post(`${environment.baseUrl}users/signup`,data)
  }
  signIn(data:any):Observable<any>{
    return this.http.post(`${environment.baseUrl}users/signin`,data)
  }
   changePassword(data:any):Observable<any>{
    return this.http.patch(`${environment.baseUrl}users/change-password`,data)
  }
   uploadProfilePhoto(data:any):Observable<any>{
    return this.http.put(`${environment.baseUrl}users/upload-photo`,data)
  }
   getLoggedUserData():Observable<any>{
    return this.http.get(`${environment.baseUrl}users/profile-data`)
  }
  logout(){
  localStorage.removeItem('token');
 this.router.navigate(['/login']);
 this.isloggedIn.next(false);

}
}
