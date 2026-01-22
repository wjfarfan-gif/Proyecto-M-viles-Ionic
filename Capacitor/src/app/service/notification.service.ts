import { Injectable } from '@angular/core';
import { LocalNotifications } from '@capacitor/local-notifications';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor() { }

  /**
   * Solicita al usuario los permisos necesarios para enviar notificaciones.
   * Esto es crucial para iOS y Android 13+.
   */
  async requestPermissions(): Promise<boolean> {
    const permission = await LocalNotifications.requestPermissions();
    // Retorna true si el estado es 'granted' (concedido)
    return permission.display === 'granted';
  }
  async scheduleNotification(title: string, body: string): Promise<void> {
    const hasPermission = await this.requestPermissions();

    if (!hasPermission) {
      console.warn('Permisos de notificación denegados por el usuario.');
      alert('Necesitas otorgar permisos de notificación para usar esta función.');
      return;
    }

    // Si tenemos permiso, programamos la notificación
    await LocalNotifications.schedule({
      notifications: [
        {
          title: title,
          body: body,
          id: Date.now(), // Usamos un ID único para cada notificación
          schedule: { at: new Date(Date.now() + 500) }, // Se dispara en 0.5 segundos
          sound: undefined, 
          attachments: undefined,
          actionTypeId: "",
          extra: null
        }
      ]
    });
    console.log('Notificación programada con éxito.');
  }
}