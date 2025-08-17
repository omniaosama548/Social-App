import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Iuser } from '../../interfaces/iuser';
@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private http:HttpClient) { }
  private userDataSubject = new BehaviorSubject<Iuser | null>(null);
    userData$ = this.userDataSubject.asObservable();
    setUserData(user: Iuser) {
    this.userDataSubject.next(user);
  }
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
}
