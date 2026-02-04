import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private afAuth: AngularFireAuth) {}

  // Login with email and password
  login(email: string, password: string): Promise<any> {
    return this.afAuth.signInWithEmailAndPassword(email, password);
  }

  // Logout
  logout(): Promise<void> {
    return this.afAuth.signOut();
  }

  // Check authentication state
  getAuthState(): Observable<any> {
    return this.afAuth.authState;
  }
}
