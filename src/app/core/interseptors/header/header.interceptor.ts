import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
  const Id=inject(PLATFORM_ID)
  if(isPlatformBrowser(Id)){
    if(localStorage.getItem("Token")!=null){
      req=req.clone({
        setHeaders:{token:localStorage.getItem("Token")!}
      })
    }
  }
  return next(req)
};
