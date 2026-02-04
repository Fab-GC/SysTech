import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { GeneratePdfFormService } from '../../share/services/generate-pdf-form.service';
import { SignaturePadComponent } from '../../share/components/signature-pad/signature-pad.component';
import { EvidenceComponent } from '../../share/components/evidence/evidence.component';
import { ClientService } from '../../share/services/clients.service';
import { debounceTime, switchMap } from 'rxjs/operators';
import { NgxSpinnerService } from 'ngx-spinner';
import Swal from 'sweetalert2';
import { FormService } from '../../share/services/form.service';
import * as pdfMake from 'pdfmake/build/pdfmake';
import { NavbarComponent } from '../../share/components/navbar/navbar.component';
import { ShareModule } from '../../share/share.module';
import { CommonModule } from '@angular/common';
import { AngularFireStorage } from '@angular/fire/compat/storage';

@Component({
  standalone: true,
  selector: 'app-services-form',
  templateUrl: './services-form.component.html',
  styleUrl: './services-form.component.scss',
  providers: [MessageService],
  imports: [
    NavbarComponent,
    ShareModule,
    EvidenceComponent,
    SignaturePadComponent,
    CommonModule,
  ],
})
export class ServicesFormComponent implements OnInit {
  @ViewChild('images') images!: EvidenceComponent;
  @ViewChild('signature') signature!: SignaturePadComponent;
  public serviceTypes: any[] = [];
  public ingredient: any;
  public form!: FormGroup;
  public cities: City[] | undefined;
  showOptions = false;
  public jobs: string[] = [
    'Limpieza',
    'Cam ok',
    'Horario correcto',
    'Conexion P2P',
    'Estado de la red',
    'Verificación de passwords',
    'Reinicio de equipos',
    'Revision de Logs',
    'Revision de camaras',
    'Cam online en caso de IP',
    'Verificación remota',
    'Comentarios al personal',
  ];
  public table: TableDataModel[] = [
    { label: 'Prueba de voltaje', control: 'voltaje' },
    { label: 'Test de UPS', control: 'testUps' },
    { label: 'Test de HDD', control: 'HDD' },
    { label: 'Prueba de red', control: 'RED' },
    { label: 'Ancho de banda IP', control: 'IP' },
  ];
  public tableRadios: string[] = [
    'Totalmente en desacuerdo',
    'Desacuerdo',
    'Neutral',
    'De acuerdo',
    'Totalmente de acuerdo',
  ];
  public checkImages: boolean = true;
  public formSubmitted: boolean = false;
  public formSubmittedcheck: boolean = false;
  public clientOptions: any[] = [];
  public statusEvidence!: string;

  constructor(
    private fb: FormBuilder,
    private messageService: MessageService,
    private generatePdfFormService: GeneratePdfFormService,
    private clientService: ClientService,
    private spinner: NgxSpinnerService,
    private formService: FormService,
    private storage: AngularFireStorage
  ) {
    this.form = this.fb.group({
      client: ['', Validators.required],
      date: [new Date(), Validators.required],
      address: ['', Validators.required],
      period: ['', Validators.required],
      failure: ['', Validators.required],
      equipmentData: ['', Validators.required],
      serviceType: ['', Validators.required],
      jobs: ['', Validators.required],
      voltaje: [''],
      testUps: [''],
      HDD: [],
      RED: [],
      IP: [],
      support3level: ['', Validators.required],
      support3levelDetail: [''],
      cotizacion: ['', Validators.required],
      cotizacionDetail: [''],
      osbv: [''],
      nextService: ['', Validators.required],
      responsibleTech: ['', Validators.required],
      nombreQuienRecibe: [''],
      email: [''],
    });

    this.cities = [
      { name: 'New York', code: 'NY' },
      { name: 'Rome', code: 'RM' },
      { name: 'London', code: 'LDN' },
      { name: 'Istanbul', code: 'IST' },
      { name: 'Paris', code: 'PRS' },
    ];
  }

  ngOnInit(): void {
    window.scroll(0, 0);
    this.getClients();
  }

  async getClients() {
    this.form
      .get('client')
      ?.valueChanges.pipe(
        debounceTime(300),
        switchMap((value) => this.clientService.searchClients(value))
      )
      .subscribe((options) => {
        this.clientOptions = options;
      });
  }

  async send() {
    this.spinner.show();
    if (this.formSubmittedcheck) {
      this.spinner.hide();
      return;
    }
    if (this.statusEvidence === 'active') {
      this.messageService.add({
        severity: 'error',
        summary: 'Error de evidencia',
        detail: 'Confirme evidencia agregada, para poder seguir con el proceso',
      });
      this.spinner.hide();
      return;
    }
    this.formSubmittedcheck = true;
    if (!this.form.valid) {
      this.form.markAllAsTouched();
      this.formSubmitted = true;
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Revisa tus información.',
      });
      this.formSubmittedcheck = false;
      this.spinner.hide();
      return;
    }
    const formValues: FormValuesModel = this.form.getRawValue();
    let signature = this.signature.saveSignature();
    if (signature === undefined) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se proporciono la firma.',
      });
      return;
    }
    try {
      this.formSubmittedcheck = false;
      const response: any = await this.generatePdfFormService.generatePdfForm(
        formValues,
        this.images.images,
        signature as string
      );
      const file = this.base64ToFile(
        'data:application/pdf;base64,' + response.document,
        'Reporte - ' + formValues.date
      );
      const url = await this.uploadFile(
        file,
        formValues.client,
        formValues.date
      );
      formValues.url = url;
      await this.formService.saveFormData('serviceRecords', formValues);
      Swal.fire({
        title: 'Documento PDF Registrado',
        text: 'Abrir documento',
        icon: 'info',
        showCancelButton: true,
        confirmButtonText: 'Ver PDF',
        cancelButtonText: 'Cerrar',
        confirmButtonColor: '#0791be',
        cancelButtonColor: '#d33',
      }).then((result) => {
        const fonts = {
          Roboto: {
            normal:
              'https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-Regular.ttf',
            bold: 'https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-Medium.ttf',
            italics:
              'https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-Italic.ttf',
            bolditalics:
              'https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-MediumItalic.ttf',
          },
        };
        if (result.isConfirmed) {
          pdfMake.createPdf(response.documentDefinition, {}, fonts).open();
        }
      });
      this.form.reset();
      this.resetComponent();
      this.form.get('date')?.setValue(new Date());
      setTimeout(() => {
        const canvas = document.getElementById(
          'canvaSignature'
        ) as HTMLCanvasElement;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
        window.scrollTo(0, 0);
      }, 1000);
      this.spinner.hide();
    } catch (error: any) {
      console.log(error);
      this.spinner.hide();
      this.messageService.add({
        severity: 'error',
        summary: 'Hubo un error intentalo más tarde',
        detail: 'Error en el registro',
        life: 3000,
      });
    }
  }

  convertImagesToBase64(images: File[]): Promise<string[]> {
    return Promise.all(
      images.map((image) => this.generatePdfFormService.convertToBase64(image))
    );
  }

  resetComponent(): void {
    this.checkImages = false;
    setTimeout(() => {
      this.checkImages = true;
    }, 0);
  }

  // Método para seleccionar una opción y asignarla al input
  selectOption(option: any) {
    this.form.get('client')?.setValue(option.social);
    this.form.get('address')?.setValue(option.address);
    this.form.get('serviceType')?.setValue(option.event);
    this.form.get('email')?.setValue(option.email);
    this.showOptions = false;
  }

  // Oculta las opciones cuando se pierde el enfoque, con un retraso para permitir la selección con clic
  hideOptions() {
    setTimeout(() => (this.showOptions = false), 200);
  }

  public activeEvent($event: string): void {
    this.statusEvidence = $event;
  }

  private async uploadFile(
    event: any,
    client: string,
    date: string
  ): Promise<string> {
    const file = event;
    const filePath = `pdfs/${client}/Registro-${date}`;
    const fileRef = this.storage.ref(filePath);
    const task = this.storage.upload(filePath, file);
    await task.snapshotChanges().toPromise();
    const url = await fileRef.getDownloadURL().toPromise();
    console.log('URL del archivo subido:', url);
    return url;
  }

  private base64ToFile(base64String: string, fileName: string): File {
    const byteString = atob(base64String.split(',')[1]);
    const mimeType = base64String.split(',')[0].split(':')[1].split(';')[0];
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const intArray = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
      intArray[i] = byteString.charCodeAt(i);
    }
    return new File([arrayBuffer], fileName, { type: mimeType });
  }
}

export interface TableDataModel {
  label: string;
  control: string;
}

interface City {
  name: string;
  code: string;
}

export interface FormValuesModel {
  client: string;
  date: string;
  address: string;
  period: string;
  failure: string;
  equipmentData: string;
  serviceType: string;
  jobs: string[];
  voltaje: string;
  testUps: string;
  HDD: string;
  RED: string;
  IP: string;
  support3level: string;
  support3levelDetail: string;
  cotizacion: string;
  cotizacionDetail: string;
  osbv: string;
  nextService: string;
  responsibleTech: string;
  nombreQuienRecibe: string;
  email: string;
  url?: any;
  user?: string;
}
