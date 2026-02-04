import { Component, OnInit } from '@angular/core';
import { FormService } from '../../share/services/form.service';
import { ShareModule } from '../../share/share.module';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../share/components/navbar/navbar.component';
import { NgxSpinnerService } from 'ngx-spinner';
import { MessageService } from 'primeng/api';
import Swal from 'sweetalert2';

@Component({
  standalone: true,
  selector: 'app-services-list',
  templateUrl: './services-list.component.html',
  styleUrls: ['./services-list.component.css'],
  imports: [NavbarComponent, ShareModule, CommonModule],
  providers: [MessageService],
})
export class ServicesListComponent implements OnInit {
  public customers: any[] = [];
  public rows = 30;
  public collection = 'serviceRecords';
  public totalRecords = 0;
  public firstDocument: any = null;
  public lastDocument: any = null;
  public direction: 'next' | 'prev' = 'next';
  public loading = false;
  public atFirstPage = true;

  constructor(
    private formService: FormService,
    private spinner: NgxSpinnerService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    window.scroll(0,0);
    this.updateTotalRecords();
    this.loadData();
  }

  /**
   * Obtiene el total de registros de la colección.
   */
  updateTotalRecords() {
    this.formService
      .getTotalRecords(this.collection)
      .then((count: any) => {
        this.totalRecords = count;
      })
      .catch((error: any) => {
        console.error('Error al obtener el total de registros:', error);
      });
  }

  loadData() {
    if (this.loading) return;
    this.loading = true;
    this.spinner.show();

    const pivotDocument =
      this.direction === 'next' ? this.lastDocument : this.firstDocument;

    this.formService
      .getPaginatedData(
        this.collection,
        this.rows,
        pivotDocument,
        this.direction
      )
      .then((data: any) => {
        this.spinner.hide();
        if (data.length === 0) {
          Swal.fire({
            icon: "error",
            title: "Registro de servicios",
            text: "No se encuentran más registros",
          });

          return;
        }
        this.firstDocument = data[0]._doc; // Primer documento de la página actual
        this.lastDocument = data[data.length - 1]._doc; // Último documento de la página actual
        this.customers = data;
      })
      .catch((error: any) => {
        Swal.fire({
          icon: "error",
          title: "Registro de servicios",
          text: "No se encuentran más registros",
        });
      })
      .finally(() => {
        this.loading = false;
      });
  }

  /**
   * Avanza a la siguiente página.
   */
  next() {
    if (!this.isLastPage()) {
      this.direction = 'next';
      this.loadData();
    } else {
      console.warn('Estás en la última página.');
    }
  }

  /**
   * Retrocede a la página anterior.
   */
  prev() {
    this.direction = 'prev';
    if (!this.isFirstPage()) {
      this.loadData();
    } else {
      console.warn('Estás en la primera página.');
    }
  }

  /**
   * Resetea la paginación y carga los datos desde el principio.
   */
  reset() {
    this.firstDocument = null;
    this.lastDocument = null;
    this.direction = 'next';
    this.loadData();
  }

  /**
   * Verifica si es la última página.
   * @returns true si estás en la última página, false de lo contrario.
   */
  isLastPage(): boolean {
    return this.customers.length < this.rows && this.lastDocument === null;
  }

  /**
   * Verifica si es la primera página.
   * @returns true si estás en la primera página, false de lo contrario.
   */
  isFirstPage(): boolean {
    return false;
  }
}
