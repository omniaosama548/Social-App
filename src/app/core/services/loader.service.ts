import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {
 private requests = 0;
  loading$ = new BehaviorSubject<boolean>(false);

  show() {
    this.requests++;
    this.loading$.next(true);
  }

  hide() {
    this.requests = Math.max(this.requests - 1, 0);
    if (this.requests === 0) {
      this.loading$.next(false);
    }
  }
}
