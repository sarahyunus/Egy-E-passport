import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, throwError, timeout } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { PassportData, QRCodeData, Wallet } from '../../../shared/models/wallet.model';

const REQUEST_TIMEOUT_MS = 10000;

@Injectable({ providedIn: 'root' })
export class WalletService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.baseApiUrl}/api/wallet`;

  getWallet(): Observable<Wallet> {
    return this.http.get<Wallet>(this.baseUrl).pipe(
      timeout(REQUEST_TIMEOUT_MS),
      catchError((err) => throwError(() => err)),
    );
  }

  getPassport(): Observable<PassportData> {
    return this.http.get<PassportData>(`${this.baseUrl}/passport`).pipe(
      timeout(REQUEST_TIMEOUT_MS),
      catchError((err) => throwError(() => err)),
    );
  }

  getQRCode(): Observable<QRCodeData> {
    return this.http.get<QRCodeData>(`${this.baseUrl}/qr`).pipe(
      timeout(REQUEST_TIMEOUT_MS),
      catchError((err) => throwError(() => err)),
    );
  }

  refreshQRCode(): Observable<QRCodeData> {
    return this.http.post<QRCodeData>(`${this.baseUrl}/qr/refresh`, {}).pipe(
      timeout(REQUEST_TIMEOUT_MS),
      catchError((err) => throwError(() => err)),
    );
  }

  downloadPassportPdf(): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/passport/pdf`, { responseType: 'blob' }).pipe(
      timeout(REQUEST_TIMEOUT_MS),
      catchError((err) => throwError(() => err)),
    );
  }
}
