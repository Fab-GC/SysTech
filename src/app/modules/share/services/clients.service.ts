import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { collection, addDoc } from '@angular/fire/firestore';
import { firstValueFrom, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  constructor(private firestore: AngularFirestore) {}

  getCollectionData(collectionName: string): Promise<any[]> {
    return firstValueFrom(
      this.firestore.collection(collectionName).valueChanges()
    );
  }

  addClient(clientData: any) {
    return this.firestore.collection('clients').add(clientData);
  }

  searchClients(value: string): Observable<any[]> {
    const lowercaseValue = value?.toLowerCase();
    return this.firestore
      .collection('clients')
      .valueChanges()
      .pipe(
        map((data: any[]) =>
          data.filter((doc) =>
            doc.social.toLowerCase().includes(lowercaseValue)
          )
        )
      );
  }
}
