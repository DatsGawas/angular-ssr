import { Component, signal } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('mean-ssr-app');

  // Array of navigation options
  navOptions = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Login', path: '/login' },
    { label: 'Signup', path: '/signup' }
  ];

  constructor(private router: Router) {}

  // Routing logic for navigation
  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}
