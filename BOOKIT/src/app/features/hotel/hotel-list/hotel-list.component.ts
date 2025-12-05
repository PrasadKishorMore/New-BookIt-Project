import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Hotel {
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
  selector: 'app-hotel-list',
  imports: [CommonModule,FormsModule],
  standalone:true,
  templateUrl: './hotel-list.component.html',
  styleUrl: './hotel-list.component.css'
})
export class HotelListComponent {

    hotels: Hotel[] = [
    {
      id: 1,
      name: "Grand Palace Hotel",
      city: "Mumbai",
      price: 4500,
      rating: 4.5,
      photoUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      features: ["Swimming Pool", "Free WiFi", "Spa"]
    },
    {
      id: 2,
      name: "Seaside Resort",
      city: "Goa",
      price: 7200,
      rating: 4.8,
      photoUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      features: ["Beach Access", "Pool", "Spa", "Free WiFi"]
    },
    {
      id: 3,
      name: "Mountain Retreat",
      city: "Shimla",
      price: 3500,
      rating: 4.2,
      photoUrl: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      features: ["Mountain View", "Free WiFi"]
    },
    {
      id: 4,
      name: "Urban Luxury Suites",
      city: "Delhi",
      price: 8900,
      rating: 4.9,
      photoUrl: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      features: ["Pool", "Spa", "Gym", "Free WiFi"]
    }
  ];

  // Filtering properties
  destinationFilter: string = '';
  priceFilter: string = 'all';
  sortBy: string = 'recommended';
  filteredHotels: Hotel[] = [];

  // Booking properties
  showBookingCard: boolean = false;
  selectedHotel: Hotel | null = null;
  bookingData: BookingData = {
    checkIn: '',
    checkOut: '',
    guests: 1
  };
  showToast: boolean = false;

  ngOnInit(): void {
    // Initialize filtered hotels with all hotels
    this.filteredHotels = [...this.hotels];
  }

  // Apply filters to hotel list
  applyFilters(): void {
    this.filteredHotels = this.hotels.filter(hotel => {
      // Destination filter
      if (this.destinationFilter && 
          !hotel.name.toLowerCase().includes(this.destinationFilter.toLowerCase()) && 
          !hotel.city.toLowerCase().includes(this.destinationFilter.toLowerCase())) {
        return false;
      }
      
      // Price filter
      if (this.priceFilter !== 'all') {
        if (this.priceFilter === '0-2500' && hotel.price > 2500) return false;
        if (this.priceFilter === '2500-5000' && (hotel.price < 2500 || hotel.price > 5000)) return false;
        if (this.priceFilter === '5000-10000' && (hotel.price < 5000 || hotel.price > 10000)) return false;
        if (this.priceFilter === '10000+' && hotel.price < 10000) return false;
      }
      
      return true;
    });
    
    // Apply sorting
    this.sortHotels();
  }

  // Sort hotels based on selected criteria
  sortHotels(): void {
    switch(this.sortBy) {
      case 'priceLow':
        this.filteredHotels.sort((a, b) => a.price - b.price);
        break;
      case 'priceHigh':
        this.filteredHotels.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        this.filteredHotels.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        // Recommended order (original order)
        this.filteredHotels.sort((a, b) => a.id - b.id);
    }
  }

  // Show booking card for selected hotel
  showBooking(hotel: Hotel): void {
    this.selectedHotel = hotel;
    this.showBookingCard = true;
    
    // Set default check-in (today) and check-out (tomorrow)
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    
    this.bookingData.checkIn = today.toISOString().split('T')[0];
    this.bookingData.checkOut = tomorrow.toISOString().split('T')[0];
  }

  // Close booking card
  closeBookingCard(): void {
    this.showBookingCard = false;
    this.selectedHotel = null;
  }

  // Calculate number of nights
  getNights(): number {
    if (!this.bookingData.checkIn || !this.bookingData.checkOut) return 0;
    
    const checkIn = new Date(this.bookingData.checkIn);
    const checkOut = new Date(this.bookingData.checkOut);
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  // Calculate taxes
  getTaxes(): number {
    if (!this.selectedHotel) return 0;
    return this.selectedHotel.price * this.getNights() * 0.18; // 18% tax
  }

  // Calculate total price
  getTotal(): number {
    if (!this.selectedHotel) return 0;
    return this.selectedHotel.price * this.getNights() + this.getTaxes();
  }

  // Confirm booking
  confirmBooking(): void {
    if (!this.selectedHotel) return;
    
    // Show confirmation toast
    this.showToast = true;
    
    // Hide toast after 3 seconds
    setTimeout(() => {
      this.showToast = false;
      this.closeBookingCard();
    }, 3000);
  }
}
