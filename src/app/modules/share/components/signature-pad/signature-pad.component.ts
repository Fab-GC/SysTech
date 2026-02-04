import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import SignaturePad from 'signature_pad';

@Component({
  selector: 'app-signature-pad',
  templateUrl: './signature-pad.component.html',
  styleUrls: ['./signature-pad.component.css'],
  standalone: true,
  providers: [MessageService],
})
export class SignaturePadComponent implements AfterViewInit {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  private signaturePad!: SignaturePad;

  constructor(private messageService: MessageService) {}

  ngAfterViewInit() {
    const canvas = this.canvasRef.nativeElement;
    this.signaturePad = new SignaturePad(canvas);
  }

  clearSignature() {
    this.signaturePad.clear();
  }

  saveSignature() {
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Revisa tus información.',
    });
    if (this.signaturePad.isEmpty()) {
      return;
    }
    const signatureData = this.signaturePad.toDataURL('image/png');
    return signatureData;
  }
}
