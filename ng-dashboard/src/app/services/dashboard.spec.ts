import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController,
} from '@angular/common/http/testing';

import { firstValueFrom, skip, take } from 'rxjs';
import { DashboardService } from './dashboard';

describe('DashboardService', () => {
  let service: DashboardService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    // Vitest 环境下，显式 reset 最稳，避免 “test module already instantiated”
    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      providers: [DashboardService, provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(DashboardService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch stats from API', async () => {
    // 关键：先创建 promise，再 flush，再 await
    const p = firstValueFrom(service.getStats());

    const req = httpMock.expectOne('http://localhost:3001/stats');
    expect(req.request.method).toBe('GET');
    req.flush({ users: 128, orders: 42, errorsToday: 3 });

    const stats = await p;
    expect(stats.users).toBe(128);
    expect(stats.orders).toBe(42);
    expect(stats.errorsToday).toBe(3);
  });

  it('should fallback and set apiDown$ when stats API fails', async () => {
    // 跳过初始 false，等下一次（出错后）变 true
    const apiDownP = firstValueFrom(service.apiDown$.pipe(skip(1), take(1)));

    const statsP = firstValueFrom(service.getStats());

    const req = httpMock.expectOne('http://localhost:3001/stats');
    req.error(new ProgressEvent('error'));

    const stats = await statsP;
    expect(stats.users).toBe(0);
    expect(stats.orders).toBe(0);
    expect(stats.errorsToday).toBe(0);

    const apiDown = await apiDownP;
    expect(apiDown).toBe(true);
  });
});
