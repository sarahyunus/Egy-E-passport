import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import { DashboardComponent } from './dashboard.component';
import { WalletService } from '../../features/wallet/services/wallet.service';
import { ApplicationService } from '../../features/applications/services/application.service';
import { map, of } from 'rxjs';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let walletService: WalletService;
  let applicationService: ApplicationService;

  const mockPassport = {
    number: 'EP-2025-0058247',
    issuedDate: '2020-01-15',
    expiryDate: '2099-01-15',
    status: 'valid',
    name: 'أحمد محمد علي',
    nationalId: '12345678901234'
  };

  const mockQRCode = {
    code: 'QR-CODE-1234567890',
    image: 'data:image/png;base64,...',
    issuedDate: '2024-01-15',
    expiryDate: '2024-07-15'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        provideNoopAnimations(),
        provideToastr(),
        WalletService,
        ApplicationService,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    walletService = TestBed.inject(WalletService);
    applicationService = TestBed.inject(ApplicationService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load passport data on init', () => {
    spyOn(walletService, 'getPassport').and.returnValue(of(mockPassport));
    
    component.ngOnInit();
    
    expect(walletService.getPassport).toHaveBeenCalled();
    expect(component.passportData()).toEqual(mockPassport);
  });

  it('should load QR code data on init', () => {
    spyOn(walletService, 'getQRCode').and.returnValue(of(mockQRCode));
    
    component.ngOnInit();
    
    expect(walletService.getQRCode).toHaveBeenCalled();
    expect(component.qrCodeData()).toEqual(mockQRCode);
  });

  it('should refresh QR code', () => {
    spyOn(walletService, 'refreshQRCode').and.returnValue(of(mockQRCode));
    
    component.refreshQRCode();
    
    expect(walletService.refreshQRCode).toHaveBeenCalled();
  });

  it('should set loading state to false when data is loaded', () => {
    spyOn(walletService, 'getPassport').and.returnValue(of(mockPassport));
    spyOn(walletService, 'getQRCode').and.returnValue(of(mockQRCode));
    spyOn(applicationService, 'getAllApplications').and.returnValue(of([]));
    
    component.loadDashboardData();
    
    expect(component.isLoading()).toBeFalse();
  });

  it('should handle errors gracefully', () => {
    spyOn(walletService, 'getPassport').and.returnValue(
      of(mockPassport).pipe(map(() => { throw new Error('API Error'); }))
    );

    expect(() => component.loadDashboardData()).not.toThrow();
  });

  it('should compute passport number correctly', () => {
    component.passportData.set(mockPassport);
    
    expect(component.passportNumber()).toBe(mockPassport.number);
  });

  it('should compute passport status correctly', () => {
    component.passportData.set(mockPassport);
    
    expect(component.passportStatus()).toBe(mockPassport.status);
  });

  it('should determine passport validity correctly', () => {
    component.passportData.set(mockPassport);
    
    // This test will fail after expiry date, adjust for testing
    expect(component.isPassportValid()).toBe(true);
  });
});
