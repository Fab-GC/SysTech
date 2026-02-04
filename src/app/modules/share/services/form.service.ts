import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { AngularFirestore } from '@angular/fire/compat/firestore';

@Injectable({
  providedIn: 'root',
})
export class FormService {
  constructor(private http: HttpClient, private firestore: AngularFirestore) {}

  async sendEmail(form: any): Promise<void> {
    try {
      await firstValueFrom(
        this.http.post('https://www.owt-service.com/sendEmailPublicPdf', form)
      );
    } catch (error) {
      console.error('Error en la solicitud:', error);
    }
  }

  saveFormData(collection: string, data: any): Promise<void> {
    const id = this.firestore.createId();
    return this.firestore.collection(collection).doc(id).set(data);
  }

  getTotalRecords(collection: string): Promise<number> {
    return this.firestore
      .collection(collection)
      .get()
      .toPromise()
      .then((snapshot) => {
        if (!snapshot) {
          throw new Error('No se pudo obtener los registros');
        }
        return snapshot.size;
      })
      .catch((error) => {
        console.error('Error al obtener el total de registros:', error);
        return 0;
      });
  }


  getPaginatedData<T>(
    collection: string,
    limit: number,
    pivotDocument: any,
    direction: 'next' | 'prev'
  ): Promise<T[]> {
    let query = this.firestore.collection<T>(collection).ref.orderBy('date', 'desc');
  
    if (direction === 'next' && pivotDocument) {
      query = query.startAfter(pivotDocument);
    } else if (direction === 'prev' && pivotDocument) {
      query = query.endBefore(pivotDocument);
    }
  
    return query
      .limit(limit)
      .get()
      .then((snapshot) => {
        if (snapshot.empty) {
          return [];
        }
  
        return snapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
          _doc: doc, // Documento completo para pivotes
        }));
      });
  }


 
}