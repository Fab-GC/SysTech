import { Component, OnInit } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ServiceRecord } from '../../share/interfaces/serviceRecords.interface';
import { FormService } from '../../share/services/form.service';
import { NavbarComponent } from '../../share/components/navbar/navbar.component';
import { ShareModule } from '../../share/share.module';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-delivery-list',
  standalone: true,
  templateUrl: './delivery-list.component.html',
  styleUrls: ['./delivery-list.component.css'],
  imports: [NavbarComponent, ShareModule, CommonModule],
})
export class DeliveryListComponent implements OnInit {
  customers: ServiceRecord[] = [];
  rows = 30;
  collection = 'delivery';
  totalRecords = 0;
  firstDocument: any = null;
  lastDocument: any = null;
  direction: 'next' | 'prev' = 'next';
  loading = false;

  constructor(
    private formService: FormService,
    private spinner: NgxSpinnerService
  ) {}

  ngOnInit() {
    this.updateTotalRecords();
    this.loadData();
  }

  updateTotalRecords() {
    this.formService
      .getTotalRecords(this.collection)
      .then((count) => {
        this.totalRecords = count;
      })
      .catch((error) => {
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
            icon: 'error',
            title: 'Registro de servicios',
            text: 'No se encuentran más registros',
          });

          return;
        }
        this.firstDocument = data[0]._doc; // Primer documento de la página actual
        this.lastDocument = data[data.length - 1]._doc; // Último documento de la página actual
        this.customers = data;
      })
      .catch((error: any) => {
        Swal.fire({
          icon: 'error',
          title: 'Registro de servicios',
          text: 'No se encuentran más registros',
        });
      })
      .finally(() => {
        this.loading = false;
      });
  }

  convertTimestampToDate(date: any): string {
    if (date?.toDate) {
      // Si es un Timestamp de Firestore, conviértelo a Date
      return this.formatDate(date.toDate());
    } else if (date instanceof Date) {
      // Si ya es un objeto Date
      return this.formatDate(date);
    } else if (typeof date === 'string') {
      // Si es un string, simplemente regrésalo
      return date;
    }
    return ''; // Si no es ninguno de los anteriores, regresa vacío o maneja el error
  }

  formatDate(date: Date): string {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Mes basado en cero
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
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

  // Verifica si es la última página
  isLastPage(): boolean {
    return this.customers.length < this.rows && this.lastDocument === null;
  }

  // Verifica si es la primera página
  isFirstPage(): boolean {
    return this.firstDocument === null;
  }

  // Resetea la paginación
  reset() {
    this.firstDocument = null;
    this.lastDocument = null;
    this.direction = 'next';
    this.loadData();
  }
}
