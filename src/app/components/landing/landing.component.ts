import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent implements OnInit, OnDestroy {
  heroImages = [
    'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?q=80&w=2070&auto=format&fit=crop', // Dog with vet
    'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2068&auto=format&fit=crop', // Happy dog running
    'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2043&auto=format&fit=crop'  // Cat looking
  ];
  
  currentSlide = 0;
  private slideInterval: any;

  services = [
    { title: 'Consulta General', icon: '🩺', desc: 'Chequeos completos para prevenir enfermedades y asegurar el bienestar de tu mascota.' },
    { title: 'Cirugía Avanzada', icon: '⚕️', desc: 'Quirófanos equipados con tecnología de punta para cirugías seguras.' },
    { title: 'Vacunación', icon: '💉', desc: 'Planes de vacunación personalizados según la edad y estilo de vida.' },
    { title: 'Peluquería', icon: '✂️', desc: 'Baños medicados y cortes estéticos para que tu compañero luzca genial.' }
  ];

  ngOnInit() {
    this.startCarousel();
  }

  ngOnDestroy() {
    this.stopCarousel();
  }

  startCarousel() {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopCarousel() {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.heroImages.length;
  }

  setSlide(index: number) {
    this.currentSlide = index;
    this.stopCarousel();
    this.startCarousel(); // reset timer
  }
}
