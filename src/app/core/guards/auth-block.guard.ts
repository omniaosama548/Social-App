import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authBlockGuard: CanActivateFn = (route, state) => {
 let rout=inject(Router);
 if (!localStorage.getItem('Token')) {
      return true;
    } else {
      rout.navigate(['/timeline']);
      return false;
    }
};
