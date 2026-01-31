import { Component, OnInit,ChangeDetectorRef } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { catchError, of } from 'rxjs';
@Component({
  selector: 'app-dashboard',
  imports: [HttpClientModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  users: any[] = [];

  constructor(private http: HttpClient,
    private _cdf: ChangeDetectorRef
  ) {
  }
  ngOnInit() {
  //  this.fetchUsers();
  }

    fetchUsers() {
    this.http.get<any[]>('/api/users')
      .pipe(
        catchError((err) => {
          console.error('Failed to fetch users', err);
          return of([]); // 🔑 SSR SAFETY
        })
      )
      .subscribe((data) => {
        this.users = data;
        this._cdf.detectChanges(); // Manually trigger change detection
      });
  }

  loadMoreUsers() {
    this.fetchUsers();
  }
}
