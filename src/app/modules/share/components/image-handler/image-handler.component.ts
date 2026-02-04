import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-image-handler',
  standalone: true,
  templateUrl: './image-handler.component.html',
  styleUrls: ['./image-handler.component.scss'],
  imports: [CommonModule]
})
export class ImageHandlerComponent {
  public images: ImageModel[] = [];
  public invalidFiles: string[] = [];

  onImageUpload(event: any): void {
    const files = event.target.files;
    this.invalidFiles = [];
    for (let file of files) {
      if (['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
        const reader = new FileReader();
        reader.onload = async (e: any) => {
          this.images.push({
            dataUrl: e.target.result,
            name: file.name,
            size: file.size,
          });
        };
        reader.readAsDataURL(file);
      } else {
        this.invalidFiles.push(file.name);
      }
    }
    event.target.value = '';
  }

  removeImage(index: number): void {
    this.images.splice(index, 1);
  }
}

export interface ImageModel {
  dataUrl: string;
  name: string;
  size: number;
}
