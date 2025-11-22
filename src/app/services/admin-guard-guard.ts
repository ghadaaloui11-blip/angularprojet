import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const adminGuardGuard: CanActivateFn = (route, state) => {
  const router:Router=inject(Router);
  let guardtest=localStorage.getItem('state');
  if(guardtest==='connected'){
    return true;
  }else{
    router.navigate(['/login']);
    return false ;
  }
 
};
