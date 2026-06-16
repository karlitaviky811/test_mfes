import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class Crypto {
  private readonly algorithm = { name: 'AES-GCM', length: 128 };

  private async getKey(): Promise<CryptoKey> {
    const enc = new TextEncoder();
    const keyData = enc.encode(environment.secretKeyHash);
    return crypto.subtle.importKey(
      'raw',
      keyData,
      this.algorithm,
      false,
      ['encrypt', 'decrypt']
    );
  }

  async encryptAES(plainText: string): Promise<string> {
    const key = await this.getKey();
    const enc = new TextEncoder();
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encoded = enc.encode(plainText);

    const cipherBuffer = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv },
      key,
      encoded
    );

    // Concatenar IV + mensaje cifrado
    const combined = new Uint8Array(iv.length + cipherBuffer.byteLength);
    combined.set(iv);
    combined.set(new Uint8Array(cipherBuffer), iv.length);

    // Convertir a Base64
    return btoa(String.fromCharCode(...combined));
  }
}
