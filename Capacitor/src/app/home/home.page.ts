import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { GeolocationService } from '../service/geolocation.service';
import { CameraService } from '../service/camera.service'; 
import { NotificationService } from '../service/notification.service';
import { ShareService } from '../service/share.service';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IonicModule], 
  templateUrl: './home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  latitude: number | null = null;
  longitude: number | null = null;
  imageSource: string | undefined; 
  constructor(
    private geoService: GeolocationService,
    private cameraService: CameraService,
    private notificationService: NotificationService,
    private shareService: ShareService
  ) {}
  async obtenerUbicacion() {
    const position = await this.geoService.obtenerUbicacion();
    this.latitude = position.coords.latitude;
    this.longitude = position.coords.longitude;
  }
  async takePhoto() {
    const imagePath = await this.cameraService.takePhoto();
    if (imagePath) {
        this.imageSource = imagePath; 
    }
  }
  async enviarNotificacion() {
    await this.notificationService.scheduleNotification(
      '¡Alerta de Ionic!', 
      'Esta es una notificación local programada desde el componente.'
    );
  }
  async sharePhoto() {
    if (this.imageSource) {
        await this.shareService.shareImage(this.imageSource);
    } else {
        alert('¡Primero toma y guarda una foto!');
    }
  }
    
}
