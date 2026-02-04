import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import moment from 'moment';
import * as pdfMake from 'pdfmake/build/pdfmake';
import {
  ContentImage,
  ContentText,
  TDocumentDefinitions,
} from 'pdfmake/interfaces';
import { firstValueFrom } from 'rxjs';
import { FormValuesModel } from '../../pages/services-form/services-form.component';
import { EvidenceModel } from '../components/evidence/evidence.component';
import { FormService } from './form.service';

@Injectable({
  providedIn: 'root',
})
export class GeneratePdfFormService {
  logo = '';
  constructor(private http: HttpClient, private formService: FormService) {
    this.getImages();
  }

  async getImages() {
    this.logo = String(await this.getImage('assets/img/logo.jpg'));
  }
  generatePdfForm(
    form: FormValuesModel,
    images: EvidenceModel[],
    signature: string
  ): Promise<void> {
    return new Promise<any>(async (resolve, reject) => {
      try {
        let generateBody: any = [];
        generateBody.push([
          this.generateField('Cliente:', form.client ? form.client : 'N/A'),
        ]);
        generateBody.push([
          this.generateField('Fecha:', moment(form.date).format('DD-MM-YYYY')),
        ]);
        generateBody.push([
          this.generateField('Dirección:', form.address ? form.address : 'N/A'),
        ]);
        generateBody.push([
          this.generateField('Periodo:', form.period ? form.period : 'N/A'),
        ]);
        generateBody.push([
          this.generateField(
            'Falla reportada:',
            form.failure ? form.failure : 'N/A'
          ),
        ]);
        generateBody.push([
          this.generateField(
            'Equipo Marca, Modelo, N/S:',
            form.equipmentData ? form.equipmentData : 'N/A'
          ),
        ]);
        generateBody.push([
          this.generateField(
            'Tipo de Servicio:',
            form.serviceType ? form.serviceType : 'N/A'
          ),
        ]);
        let jobs = '';
        for (const element of form.jobs) {
          if (jobs != '') {
            jobs = jobs + ', ' + element;
          } else {
            jobs = element;
          }
        }
        generateBody.push([
          this.generateField('Trabajos basicos:', jobs ? jobs : 'N/A'),
        ]);
        generateBody.push([
          this.generateField(
            'Prueba de voltaje:',
            form.voltaje ? form.voltaje : 'N/A'
          ),
        ]);
        generateBody.push([
          this.generateField(
            'Test de UPS:',
            form.testUps ? form.testUps : 'N/A'
          ),
        ]);
        generateBody.push([
          this.generateField('Test de HDD:', form.HDD ? form.HDD : 'N/A'),
        ]);
        generateBody.push([
          this.generateField('Prueba de red:', form.RED ? form.RED : 'N/A'),
        ]);
        generateBody.push([
          this.generateField('Ancho de banda IP:', form.IP ? form.IP : 'N/A'),
        ]);
        generateBody.push([
          this.generateField(
            'Requiere soporte 3er nivel:',
            form.support3level === 'true' ? 'Si' : 'No'
          ),
        ]);
        generateBody.push([
          this.generateField(
            'Detalle:',
            form.support3levelDetail ? form.support3levelDetail : 'N/A'
          ),
        ]);
        generateBody.push([
          this.generateField(
            'Requiere cotización:',
            form.cotizacion === 'true' ? 'Si' : 'No'
          ),
        ]);
        generateBody.push([
          this.generateField(
            'Num. partes:',
            form.cotizacionDetail ? form.cotizacionDetail : 'N/A'
          ),
        ]);
        generateBody.push([
          this.generateField('Observaciones:', form.osbv ? form.osbv : 'N/A'),
        ]);
        generateBody.push([
          this.generateField(
            'Proximo servicio:',
            form.nextService ? form.nextService : 'N/A'
          ),
        ]);
        generateBody.push([
          this.generateField(
            'Tecnico encargado de servicio:',
            form.responsibleTech ? form.responsibleTech : 'N/A'
          ),
        ]);
        generateBody.push([
          this.generateField(
            'Nombre y firma de quien recibe:',
            form.nombreQuienRecibe ? form.nombreQuienRecibe : 'N/A'
          ),
        ]);
        generateBody.push([
          this.generateField('Email:', form.email ? form.email : 'N/A'),
        ]);

        let Myimage: ContentImage[] = [];

        let evidencia: any[] = [];

        let index = 0;
        for (const element of images) {
          if (element.antes) {
            evidencia.push({
              text: [
                {
                  text: 'Evidencia ' + (index + 1) + ' antes:',
                  fontSize: 15,
                  bold: true,
                  margin: [10, 10, 10, 5],
                },
              ],
            });
            evidencia.push({
              image: element.antes.dataUrl,
              width: 250,
              alignment: 'center',
            });
          }
          if (element.despues) {
            evidencia.push({
              text: [
                {
                  text: 'Evidencia ' + (index + 1) + ' despues:',
                  fontSize: 15,
                  bold: true,
                  margin: [10, 10, 10, 5],
                },
              ],
            });
            evidencia.push({
              image: element.despues.dataUrl,
              width: 250,
              alignment: 'center',
            });
          }
          index++;
        }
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

        const documentDefinition: TDocumentDefinitions = {
          pageMargins: [40, 90, 40, 40],
          header: {
            margin: [40, 20, 40, 10],
            columns: [
              {
                text: [
                  {
                    text: 'SYS-TECH INFORMATICA S.A. DE C.V. \n',
                    bold: true,
                    fontSize: 15,
                    color: '#06A1E6',
                  },
                  {
                    text: 'Tonga 27, Euzkadi, Azcapotzalco, 02660, CDMX \n',
                    bold: true,
                    color: '#06A1E6',
                  },
                  {
                    text: 'SISTEMAS INTEGRALES, CCTV, SISTEMAS VS INCENDIOS, INFORMÁTICA, CONSUMBLES \n',
                    bold: true,
                    color: '#06A1E6',
                  },
                  {
                    text: 'REPORTE DE SERVICIOS \n',
                    bold: true,
                    fontSize: 15,
                  },
                ],
                fontSize: 10,
              },
              {
                image: 'logo',
                width: 80,
                height: 40,
                alignment: 'right',
                marginTop: 2,
              },
            ],
          },
          content: [
            {
              table: {
                widths: ['100%'],
                body: generateBody,
              },
              layout: {
                hLineColor: function () {
                  return '#D3D3D3';
                },
                vLineColor: function () {
                  return '#D3D3D3';
                },
                hLineWidth: function () {
                  return 0.5;
                },
                vLineWidth: function () {
                  return 0.5;
                },
              },
            },
            {
              image: signature,
              width: 200,
              alignment: 'center',
            },
            {
              text: [
                {
                  text: form.client,
                  fontSize: 15,
                  bold: true,
                  margin: [10, 10, 10, 5],
                  alignment: 'center',
                },
              ],
            },

            {
              text: [
                {
                  text: 'Evidencia de tareas realizadas:',
                  fontSize: 15,
                  bold: true,
                  margin: [10, 10, 10, 5],
                },
              ],
              pageBreak: 'before',
            },
            ...evidencia,
          ],
          images: {
            logo: this.logo,
          },
          styles: {
            header: {
              fontSize: 18,
              bold: true,
              color: '#FFFFFF',
              fillColor: '#38617A',
              marginBottom: 15, // Espacio debajo del header
            },
            subheader: {
              fontSize: 16,
              bold: true,
              color: '#FFFFFF',
              fillColor: '#00AAE3',
              marginBottom: 10,
            },
            label: {
              fontSize: 12,
              color: '#555555', // Color gris para las etiquetas
            },
            value: {
              bold: true,
              fontSize: 14,
              color: '#000000', // Color negro para los valores
              marginBottom: 5,
            },
          },
          defaultStyle: {
            font: 'Roboto',
            lineHeight: 1.3, // Aumenta el interlineado para mejorar la legibilidad
          },
        };
        pdfMake.createPdf(documentDefinition, {}, fonts).download();
        pdfMake
          .createPdf(documentDefinition, {}, fonts)
          .getBase64(async (base64) => {
            const data = {
              name: form.client,
              date: form.date,
              address: form.address,
              serviceType: form.serviceType,
              document: base64,
              documentDefinition: documentDefinition
            };
            resolve(data);
          });
      } catch (error) {
        console.log(error);
      }
    });
  }


  generateDeliveryForm(
    form: FormValuesModel,
    images: EvidenceModel[],
    signature: string
  ): Promise<void> {
    return new Promise<any>(async (resolve, reject) => {
      try {
        let generateBody: any = [];
        generateBody.push([
          this.generateField('¿Quién entrega?:', form.user ? form.user : 'N/A'),
        ]);
        generateBody.push([
          this.generateField('¿Quién recibe?:',form.client ? form.client : 'N/A'),
        ]);
        generateBody.push([
          this.generateField('Fecha:', moment(form.date).format('DD-MM-YYYY')),
        ]);
        let evidencia: any[] = [];
        let index = 0;
        for (const element of images) {
          if (element.antes) {
            evidencia.push({
              text: [
                {
                  text: 'Evidencia ' + (index + 1) + ' antes:',
                  fontSize: 15,
                  bold: true,
                  margin: [10, 10, 10, 5],
                },
              ],
            });
            evidencia.push({
              image: element.antes.dataUrl,
              width: 250,
              alignment: 'center',
            });
          }
          if (element.despues) {
            evidencia.push({
              text: [
                {
                  text: 'Evidencia ' + (index + 1) + ' despues:',
                  fontSize: 15,
                  bold: true,
                  margin: [10, 10, 10, 5],
                },
              ],
            });
            evidencia.push({
              image: element.despues.dataUrl,
              width: 250,
              alignment: 'center',
            });
          }
          index++;
        }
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

        const documentDefinition: TDocumentDefinitions = {
          pageMargins: [40, 90, 40, 40],
          header: {
            margin: [40, 20, 40, 10],
            columns: [
              {
                text: [
                  {
                    text: 'SYS-TECH INFORMATICA S.A. DE C.V. \n',
                    bold: true,
                    fontSize: 15,
                    color: '#06A1E6',
                  },
                  {
                    text: 'Tonga 27, Euzkadi, Azcapotzalco, 02660, CDMX \n',
                    bold: true,
                    color: '#06A1E6',
                  },
                  {
                    text: 'SISTEMAS INTEGRALES, CCTV, SISTEMAS VS INCENDIOS, INFORMÁTICA, CONSUMBLES \n',
                    bold: true,
                    color: '#06A1E6',
                  },
                  {
                    text: 'REPORTE DE SERVICIOS \n',
                    bold: true,
                    fontSize: 15,
                  },
                ],
                fontSize: 10,
              },
              {
                image: 'logo',
                width: 80,
                height: 40,
                alignment: 'right',
                marginTop: 2,
              },
            ],
          },
          content: [
            {
              table: {
                widths: ['100%'],
                body: generateBody,
              },
              layout: {
                hLineColor: function () {
                  return '#D3D3D3';
                },
                vLineColor: function () {
                  return '#D3D3D3';
                },
                hLineWidth: function () {
                  return 0.5;
                },
                vLineWidth: function () {
                  return 0.5;
                },
              },
            },
            {
              image: signature,
              width: 200,
              alignment: 'center',
            },
            {
              text: [
                {
                  text: form.client,
                  fontSize: 15,
                  bold: true,
                  margin: [10, 10, 10, 5],
                  alignment: 'center',
                },
              ],
            },

            {
              text: [
                {
                  text: 'Evidencia de entrega realizada:',
                  fontSize: 15,
                  bold: true,
                  margin: [10, 10, 10, 5],
                },
              ],
              pageBreak: 'before',
            },
            ...evidencia,
          ],
          images: {
            logo: this.logo,
          },
          styles: {
            header: {
              fontSize: 18,
              bold: true,
              color: '#FFFFFF',
              fillColor: '#38617A',
              marginBottom: 15, // Espacio debajo del header
            },
            subheader: {
              fontSize: 16,
              bold: true,
              color: '#FFFFFF',
              fillColor: '#00AAE3',
              marginBottom: 10,
            },
            label: {
              fontSize: 12,
              color: '#555555', // Color gris para las etiquetas
            },
            value: {
              bold: true,
              fontSize: 14,
              color: '#000000', // Color negro para los valores
              marginBottom: 5,
            },
          },
          defaultStyle: {
            font: 'Roboto',
            lineHeight: 1.3, // Aumenta el interlineado para mejorar la legibilidad
          },
        };
        pdfMake.createPdf(documentDefinition, {}, fonts).download();
        pdfMake
          .createPdf(documentDefinition, {}, fonts)
          .getBase64(async (base64) => {
            const data = {
              name: form.client,
              date: form.date,
              address: form.address,
              serviceType: form.serviceType,
              document: base64,
              documentDefinition: documentDefinition
            };
            resolve(data);
          });
      } catch (error) {
        console.log(error);
      }
    });
  }

  generateField(
    label: string | undefined,
    value: string | undefined
  ): ContentText {
    return {
      text: [
        {
          text: `${label ?? 'N/A'} \n`,
          style: ['label'],
        },
        {
          text: value ?? 'N/A',
          style: ['value'],
        },
      ],
    };
  }
  generateHeader(value: string): ContentText {
    return {
      text: value,
      style: ['header'],
    };
  }
  generateSubheader(value: string): ContentText {
    return {
      text: value,
      style: ['subheader'],
    };
  }
  async getImage(url: string) {
    return firstValueFrom(this.http.get(url, { responseType: 'blob' })).then(
      (value) => this.getBase64(value)
    );
  }
  getBase64(file: Blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = (data) => {
        resolve(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }

  convertToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  }
}
