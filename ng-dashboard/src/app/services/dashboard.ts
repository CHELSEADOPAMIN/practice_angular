import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';


export type OrderStatus = 'PAID' | 'PENDING' | 'FAILED';

export interface Stats {
  users: number;
  orders: number;
  errorsToday: number;
}

export interface Order {
  id: number;
  customer: string;
  status: OrderStatus;
  total: number;
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private apiDownSubject = new BehaviorSubject<boolean>(false);
  apiDown$ = this.apiDownSubject.asObservable();
  constructor(private http: HttpClient) {}

  getStats(): Observable<Stats> {
    return this.http.get<Stats>('http://localhost:3001/stats').pipe(
      tap(() => this.apiDownSubject.next(false)),
      catchError(() => {
        this.apiDownSubject.next(true);
        return of({ users: 0, orders: 0, errorsToday: 0 });
      })
    );
  }

  getRecentOrders(): Observable<Order[]> {
    return this.http.get<Order[]>('http://localhost:3001/orders').pipe(
      tap(() => this.apiDownSubject.next(false)),
      catchError(() => {
        this.apiDownSubject.next(true);
        return of([]);
      })
    );
  }
}
