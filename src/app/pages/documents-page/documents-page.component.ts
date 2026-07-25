import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../../core/services/state.service';

@Component({
  selector: 'app-documents-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-header">
      <div class="welcome-t">📁 Documents</div>
      <div class="welcome-s">All your uploaded documents and their status</div>
    </div>

    <div *ngIf="canUpload()">
      <div class="banner">✅ You can upload documents in this state</div>
      <div class="upload-cta" (click)="simulateUpload()">
        <div class="icon">☁️</div>
        <div class="title">Click to Upload Documents</div>
        <div class="desc">PNG, JPG, JPEG, PDF — up to 5MB each</div>
      </div>
    </div>

    <div *ngIf="stateData().documents.length === 0 && currentState() === 'ZERO'" class="card empty">
      <div class="icon">📭</div>
      <div class="title">No Documents Yet</div>
      <div class="desc">Start by uploading the required documents from above.</div>
    </div>

    <div *ngIf="stateData().documents.length > 0" class="docs-grid">
      <div *ngFor="let doc of stateData().documents" class="doc-card">
        <div class="doc-preview">
          <div class="file-icon">📄</div>
          <div *ngIf="doc.status === 'ok'" class="status-badge success">✓</div>
          <div *ngIf="doc.status === 'rej'" class="status-badge rejected">✕</div>
          <div *ngIf="doc.status === 'review'" class="status-badge review">🔍</div>
          <div *ngIf="doc.status === 'pending'" class="status-badge pending">◦</div>
        </div>
        <div class="doc-name">{{ doc.name }}</div>
        <div class="doc-status">
          <span *ngIf="doc.status === 'ok'" class="status ok">✅ Verified</span>
          <span *ngIf="doc.status === 'rej'" class="status rej">❌ Rejected</span>
          <span *ngIf="doc.status === 'review'" class="status review">🔍 Under Review</span>
          <span *ngIf="doc.status === 'pending'" class="status pending">⏳ Pending</span>
        </div>
        <div *ngIf="doc.status === 'rej'" class="doc-action">
          <button (click)="reuploadDocument(doc.name)" class="btn-reupload">🔄 Re-upload</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header { margin-bottom: 24px; }
    .welcome-t { font-size: 26px; font-weight: 800; margin-bottom: 4px; }
    .welcome-s { font-size: 13.5px; color: #6B7280; }

    .banner {
      background: #DCFCE7;
      border: 1px solid #BBF7D0;
      border-radius: 10px;
      padding: 12px 18px;
      font-size: 13px;
      color: #15803D;
      font-weight: 700;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .upload-cta {
      border: 2px dashed #E5E7EB;
      border-radius: 14px;
      padding: 34px;
      text-align: center;
      cursor: pointer;
      transition: all 0.2s;
      background: white;
      margin-bottom: 20px;
    }

    .upload-cta:hover {
      border-color: #C0392B;
      background: #FDECEA;
    }

    .upload-cta .icon { font-size: 40px; display: block; margin-bottom: 10px; color: #9CA3AF; }
    .upload-cta .title { font-size: 15px; font-weight: 800; margin-bottom: 4px; }
    .upload-cta .desc { font-size: 12px; color: #9CA3AF; }

    .card {
      background: white;
      border: 1.5px solid #E5E7EB;
      border-radius: 14px;
      padding: 20px;
    }

    .empty {
      text-align: center;
      padding: 40px 20px;
      color: #9CA3AF;
    }

    .empty .icon { font-size: 44px; display: block; margin-bottom: 12px; opacity: 0.4; }
    .empty .title { font-size: 16px; font-weight: 800; color: #111827; margin-bottom: 6px; }
    .empty .desc { font-size: 13px; }

    .docs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 12px;
    }

    .doc-card {
      background: white;
      border: 1.5px solid #E5E7EB;
      border-radius: 14px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      transition: all 0.2s;
    }

    .doc-card:hover {
      border-color: #C0392B;
      box-shadow: 0 4px 12px rgba(192, 57, 43, 0.15);
    }

    .doc-preview {
      width: 120px;
      height: 100px;
      border-radius: 8px;
      background: linear-gradient(135deg, #0D1B2A, #1a3a5c);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      margin-bottom: 10px;
    }

    .file-icon { font-size: 40px; }

    .status-badge {
      position: absolute;
      top: 5px;
      right: 5px;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      background: white;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    }

    .status-badge.success { color: #16A34A; }
    .status-badge.rejected { color: #DC2626; }
    .status-badge.review { color: #D97706; }
    .status-badge.pending { color: #9CA3AF; }

    .doc-name {
      font-size: 13px;
      font-weight: 700;
      color: #111827;
      margin-bottom: 6px;
      line-height: 1.3;
    }

    .doc-status { margin-bottom: 10px; }

    .status {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 10px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 700;
    }

    .status.ok { background: #DCFCE7; color: #166534; }
    .status.rej { background: #FEE2E2; color: #991B1B; }
    .status.review { background: #FEF3C7; color: #92400E; }
    .status.pending { background: #F3F4F6; color: #6B7280; }

    .doc-action { width: 100%; }

    .btn-reupload {
      width: 100%;
      padding: 6px 10px;
      border: 1.5px solid #E5E7EB;
      border-radius: 6px;
      background: white;
      color: #C0392B;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-reupload:hover {
      border-color: #C0392B;
      background: #FDECEA;
    }
  `]
})
export class DocumentsPageComponent {
  readonly stateService = inject(StateService);
  
  readonly currentState = this.stateService.currentState;
  readonly stateData = computed(() => this.stateService.getStateData());

  canUpload(): boolean {
    return this.currentState() === 'ZERO' || this.currentState() === 'DRAFT';
  }

  simulateUpload(): void {
    alert('📤 Simulating: Document upload to POST /api/applications/{id}/documents');
  }

  reuploadDocument(docName: string): void {
    alert(`🔄 Simulating: Re-uploading ${docName}`);
  }
}
