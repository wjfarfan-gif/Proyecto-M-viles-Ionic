import { Injectable } from '@angular/core';
import { Share } from '@capacitor/share';

@Injectable({
  providedIn: 'root'
})
export class ShareService {

  constructor() { }

  /**
   * Abre la interfaz nativa para compartir una foto.
   * @param imagePath La ruta permanente (URI) del archivo guardado en el dispositivo.
   */
  async shareImage(imagePath: string): Promise<void> {
    try {
      await Share.share({
        title: 'Mi Foto de Ionic',
        text: '¡Mira la foto que tomé con mi aplicación Ionic!',
        url: imagePath, 
        dialogTitle: 'Compartir foto',
      });
    } catch (error) {
      console.error('Error al intentar compartir:', error);
      alert('No se pudo abrir la interfaz para compartir.');
    }
  }
}