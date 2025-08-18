import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Iuser } from '../interfaces/iuser';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenSubject = new BehaviorSubject<string | null>(localStorage.getItem('Token'));
  private userSubject = new BehaviorSubject<Iuser | null>(null);

  token$ = this.tokenSubject.asObservable();
  user$ = this.userSubject.asObservable();

  constructor() {}

  // لما يحصل Login
  login(token: string, user: Iuser) {
    localStorage.setItem('Token', token);
    this.tokenSubject.next(token);
   this.userSubject.next(user);
  }

  logout() {
    localStorage.removeItem('Token');
    this.tokenSubject.next(null);
   this.userSubject.next(null);
  }
}
