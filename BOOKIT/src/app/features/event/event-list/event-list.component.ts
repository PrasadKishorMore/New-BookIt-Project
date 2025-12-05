import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
interface Event {
  id: number;
  name: string;
  city: string;
  price: number;
  rating?: number;
  photoUrl: string;
  features?: string[];
}

interface BookingData {
  checkIn: string;
  checkOut: string;
  guests: number;
}

@Component({
  selector: 'app-event-list',
  imports: [CommonModule,RouterModule,FormsModule],
  standalone:true,
  templateUrl: './event-list.component.html',
  styleUrl: './event-list.component.css'
})
export class EventListComponent {
  
      events: Event[] = [
    {
      id: 1,
      name: "Music Fest 2025",
      city: "Mumbai",
      price: 2000,
      rating: 4.7,
      photoUrl: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2",
      features: ["Live Bands", "Food Court", "After Party"]
    },
    {
      id: 2,
      name: "Tech Conference",
      city: "Pune",
      price: 5000,
      rating: 4.9,
      photoUrl: "https://images.unsplash.com/photo-1515165562835-cfba588b3b09",
      features: ["Workshops", "Networking", "Exhibitions"]
    },
    {
      id: 3,
      name: "Food Carnival",
      city: "Delhi",
      price: 1500,
      rating: 4.3,
      photoUrl: "https://images.unsplash.com/photo-1543353071-873f17a7a088",
      features: ["Street Food", "Drinks", "Live Music"]
    }
  ];

  // Filtering
  destinationFilter: string = '';
  priceFilter: string = 'all';
  sortBy: string = 'recommended';
  filteredEvents: Event[] = [];

  // Booking
  showBookingCard: boolean = false;
  selectedEvent: Event | null = null;
  bookingData: BookingData = {
    checkIn: '',
    checkOut: '',
    guests: 1
  };
  showToast: boolean = false;

  ngOnInit(): void {
    this.filteredEvents = [...this.events];
  }

  applyFilters(): void {
    this.filteredEvents = this.events.filter(event => {
      if (this.destinationFilter &&
          !event.name.toLowerCase().includes(this.destinationFilter.toLowerCase()) &&
          !event.city.toLowerCase().includes(this.destinationFilter.toLowerCase())) {
        return false;
      }

      if (this.priceFilter !== 'all') {
        if (this.priceFilter === '0-2500' && event.price > 2500) return false;
        if (this.priceFilter === '2500-5000' && (event.price < 2500 || event.price > 5000)) return false;
        if (this.priceFilter === '5000-10000' && (event.price < 5000 || event.price > 10000)) return false;
        if (this.priceFilter === '10000+' && event.price < 10000) return false;
      }
      return true;
    });

    this.sortEvents();
  }

  sortEvents(): void {
    switch(this.sortBy) {
      case 'priceLow':
        this.filteredEvents.sort((a, b) => a.price - b.price);
        break;
      case 'priceHigh':
        this.filteredEvents.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        this.filteredEvents.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        this.filteredEvents.sort((a, b) => a.id - b.id);
    }
  }

  showBooking(event: Event): void {
    this.selectedEvent = event;
    this.showBookingCard = true;

    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    this.bookingData.checkIn = today.toISOString().split('T')[0];
    this.bookingData.checkOut = tomorrow.toISOString().split('T')[0];
  }

  closeBookingCard(): void {
    this.showBookingCard = false;
    this.selectedEvent = null;
  }

  getNights(): number {
    if (!this.bookingData.checkIn || !this.bookingData.checkOut) return 0;
    const checkIn = new Date(this.bookingData.checkIn);
    const checkOut = new Date(this.bookingData.checkOut);
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  getTaxes(): number {
    if (!this.selectedEvent) return 0;
    return this.selectedEvent.price * this.getNights() * 0.18;
  }

  getTotal(): number {
    if (!this.selectedEvent) return 0;
    return this.selectedEvent.price * this.getNights() + this.getTaxes();
  }

  confirmBooking(): void {
    if (!this.selectedEvent) return;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
      this.closeBookingCard();
    }, 3000);
  }
}
