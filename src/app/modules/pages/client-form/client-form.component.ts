import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ClientService } from '../../share/services/clients.service';
import { LoadingService } from '../../share/services/loading.service';
import { ShareModule } from '../../share/share.module';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../share/components/navbar/navbar.component';

@Component({
  standalone: true,
  selector: 'app-client-form',
  templateUrl: './client-form.component.html',
  styleUrl: './client-form.component.scss',
  providers: [MessageService, LoadingService],
  imports: [NavbarComponent, ShareModule, CommonModule],
})
export class ClientFormComponent {
  public form!: FormGroup;
  public formSubmitted: boolean = false;

  constructor(
    private fb: FormBuilder,
    private messageService: MessageService,
    private clientService: ClientService,
    private loadingService: LoadingService
  ) {
    this.form = this.fb.group({
      address: ['', Validators.required],
      email: ['', Validators.required],
      event: ['', Validators.required],
      policy: ['', Validators.required],
      rfc: ['', Validators.required],
      social: ['', Validators.required],
    });
  }

  public onSubmit(): void {
    this.loadingService.show();
    this.formSubmitted = true;
    if (this.form.valid) {
      this.createClient();
    } else {
      this.loadingService.hide();
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Revisa tus información.',
      });
    }
  }

  public createClient() {
    const clientData = this.form.value;
    this.clientService
      .addClient(clientData)
      .then(() => {
        this.form.reset();
        this.formSubmitted = false;
        this.loadingService.hide();
        this.messageService.add({
          severity: 'success',
          summary: 'Confirmación',
          detail: 'El registro de cliente se ha generado exitosamente.',
          life: 3000,
        });
      })
      .catch((_error) => {
        this.loadingService.hide();
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Revisa tus información.',
        });
      });
  }
}
