import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService, LoginCredentials } from './auth.service';
import { environment } from '../../../environment/environment';
import { User } from '../models/user.model';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorage.clear();
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login and store user/token', () => {
    const credentials: LoginCredentials = { email: 'admin@email.com', password: '123456' };
    const mockUser: User = { id: 1, email: credentials.email, role: 'admin' } as User;
    const mockToken = 'token123';

    service.login(credentials).subscribe(user => {
      expect(user).toEqual(mockUser);
      expect(localStorage.getItem('user')).toBe(JSON.stringify(mockUser));
      expect(localStorage.getItem('token')).toBe(mockToken);
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/auth/login`);
    expect(req.request.method).toBe('POST');
    req.flush({ user: mockUser, token: mockToken });
  });

  it('should logout and clear user/token', () => {
    localStorage.setItem('user', JSON.stringify({ id: 1, email: 'a', role: 'admin' }));
    localStorage.setItem('token', 'token');
    service.logout();
    expect(localStorage.getItem('user')).toBeNull();
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('should return false for isAuthenticated if not logged in', () => {
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('should return true for isAuthenticated if logged in', () => {
    (service as any).currentUserSubject.next({ id: 1, email: 'a', role: 'admin' });
    (service as any).tokenSubject.next('token');
    expect(service.isAuthenticated()).toBeTrue();
  });
});
