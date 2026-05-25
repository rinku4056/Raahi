import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DashboardStats, AdminUser } from './dashboard.model';
import { AdminBookingSummary } from '../booking/booking.model';
import { env } from '../../../.environment';

interface TopHotel {
  name: string;
  starRating: number;
  bookingCount: number;
  revenue: number;
}

export interface BookingQueryParams {
  search?: string;
  type?: string;
  status?: string;
  amountSort?: string;
}

export interface UserQueryParams {
  search?: string;
  sortKey?: string;
  sortDir?: string;
}

@Injectable({
  providedIn: 'root',
})
export class StatsService {
  private http = inject(HttpClient);
  private adminUrl = env.baseUrl + '/admin';

  getRecentBookings(
    params: BookingQueryParams = {},
  ): Observable<AdminBookingSummary[]> {
    let httpParams = new HttpParams();
    if (params.search) httpParams = httpParams.set('search', params.search);
    if (params.type) httpParams = httpParams.set('type', params.type);
    if (params.status) httpParams = httpParams.set('status', params.status);
    if (params.amountSort)
      httpParams = httpParams.set('amountSort', params.amountSort);
    return this.http.get<AdminBookingSummary[]>(
      `${this.adminUrl}/recent-bookings`,
      { params: httpParams },
    );
  }

  getUsers(params: UserQueryParams = {}): Observable<AdminUser[]> {
    let httpParams = new HttpParams();
    if (params.search) httpParams = httpParams.set('search', params.search);
    if (params.sortKey) httpParams = httpParams.set('sortKey', params.sortKey);
    if (params.sortDir) httpParams = httpParams.set('sortDir', params.sortDir);
    return this.http.get<AdminUser[]>(`${this.adminUrl}/users`, {
      params: httpParams,
    });
  }

  getTopHotels(): Observable<TopHotel[]> {
    return this.http.get<TopHotel[]>(`${this.adminUrl}/top-hotels`);
  }

  getDashBoardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.adminUrl}/stats`);
  }
}
