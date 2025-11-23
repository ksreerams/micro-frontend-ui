import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  public isLoggedIn = signal<boolean>(false);

  login(username: string, password: string): boolean {
    // Simulate login logic
    if (username === 'user' && password === 'user') {
      this.isLoggedIn.set(true);
      return true;
    }
    return false;
  }
}
