import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { loginFirstGuard } from './login-first.guard';

describe('loginFirstGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => loginFirstGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
