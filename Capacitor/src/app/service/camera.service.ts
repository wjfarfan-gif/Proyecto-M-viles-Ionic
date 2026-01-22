import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Injectable({
  providedIn: 'root'
})
export class CameraService {

  constructor() { }

  async takePhoto(): Promise<string | undefined> {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false, 
        source: CameraSource.Camera, 
        resultType: CameraResultType.Uri // Retornamos la ruta web (webPath)
      });
  
      return image.webPath; // Retorna la URL de la imagen
    } catch (error) {
      console.error('Error al tomar la foto:', error);
      return undefined;
    }
  }

}