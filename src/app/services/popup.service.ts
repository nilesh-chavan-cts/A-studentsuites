import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PopupService {

  constructor() { }
  
  popups: { id: number; message: string; visible: boolean }[] = [];
  private idCounter = 0;

  showError(message: string): void {
    const id = this.idCounter++;
    this.popups.push({ id, message, visible: true });

    // Fade out the popup after 2 seconds
    setTimeout(() => {
      const popup = this.popups.find((p) => p.id === id);
      if (popup) {
        popup.visible = false;
        setTimeout(() => {
          this.popups = this.popups.filter((p) => p.id !== id);
        }, 500); // Wait for fade-out animation
      }
    }, 2000);
  }

  getPopups() {
    return this.popups;
  }
}
