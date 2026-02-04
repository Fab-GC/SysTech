import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ShareModule } from '../../share.module';

@Component({
  selector: 'app-evidence',
  templateUrl: './evidence.component.html',
  styleUrls: ['./image-handler.component.scss'],
  standalone: true,
  providers: [MessageService],
  imports:[CommonModule, ShareModule]
})
export class EvidenceComponent {
  public images: EvidenceModel[] = [];
  public invalidFiles: string[] = [];
  public form!: FormGroup;
  public showAdder: boolean = false;
  public antesImage: ImageModel | null = null;
  public despuesImage: ImageModel | null = null;
  @Output() activeEvent = new EventEmitter<string>();

  constructor(private messageService: MessageService) {}

  onImageUploadAntes(event: any): void {
    const files = event.target.files;
    this.invalidFiles = [];
    for (let file of files) {
      if (['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
        const reader = new FileReader();
        reader.onload = async (e: any) => {
          this.antesImage = {
            dataUrl: e.target.result,
            name: file.name,
            size: file.size,
          };
        };
        reader.readAsDataURL(file);
      } else {
        this.invalidFiles.push(file?.name);
      }
    }
    event.target.value = '';
  }
  onImageUploadDespues(event: any): void {
    const files = event.target.files;
    this.invalidFiles = [];
    for (let file of files) {
      if (['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
        const reader = new FileReader();
        reader.onload = async (e: any) => {
          this.despuesImage = {
            dataUrl: e.target.result,
            name: file.name,
            size: file.size,
          };
        };
        reader.readAsDataURL(file);
      } else {
        this.invalidFiles.push(file?.name);
      }
    }
    event.target.value = '';
  }

  addEvidence(): void {
    this.showAdder = true;
    this.activeEvent.emit('active');
  }

  confirm() {
    if (this.antesImage === null && this.despuesImage === null) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se proporcionaron Imagenes',
      });
    } else {
      this.images.push({
        antes: this.antesImage,
        despues: this.despuesImage,
      });
      this.antesImage = null;
      this.despuesImage = null;
      this.showAdder = false;
      this.activeEvent.emit('disabled');
    }
  }

  removeImage(index: number) {
    this.images.splice(index, 1);
  }
}

export interface EvidenceModel {
  antes: ImageModel | null;
  despues: ImageModel | null;
}

export interface ImageModel {
  dataUrl: string;
  name: string;
  size: number;
}
