import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { adminGuard } from './admin.guard';
import { AuthService } from '../services/auth.service';

describe('adminGuard', () => {
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    const authSpy = jasmine.createSpyObj('AuthService', ['currentUser$'], {
      currentUser$: of({ id: 1, email: 'admin@email.com', role: 'admin' })
    });
    const rSpy = jasmine.createSpyObj('Router', ['navigate']);
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: authSpy },
        { provide: Router, useValue: rSpy }
      ]
    });
    authServiceSpy = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  it('should allow admin user', (done) => {
    const result = adminGuard({} as any, {} as any);
    if (typeof (result as any).subscribe === 'function') {
      (result as any).subscribe((res: any) => {
        expect(res).toBeTrue();
        done();
      });
    } else {
      expect(result).toBeTrue();
      done();
    }
  });

  it('should redirect non-admin user', (done) => {
    authServiceSpy.currentUser$ = of({ id: 2, email: 'user@email.com', role: 'user' });
    const result = adminGuard({} as any, {} as any);
    if (typeof (result as any).subscribe === 'function') {
      (result as any).subscribe((res: any) => {
        expect(res).toBeFalse();
        expect(routerSpy.navigate).toHaveBeenCalledWith(['/']);
        done();
      });
    } else {
      expect(result).toBeFalse();
      expect(routerSpy.navigate).toHaveBeenCalledWith(['/']);
      done();
    }
  });
});
