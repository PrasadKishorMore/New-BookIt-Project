import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
interface Movie {
  id: number;
  name: string;
  city: string;
  price: number;
  date: string;
  photoUrl: string;
  categories?: string[];
}

interface BookingData {
  date: string;
  tickets: number;
}
@Component({
  selector: 'app-library-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './library-list.component.html',
  styleUrl: './library-list.component.css'
})
export class LibraryListComponent {

    movies: Movie[] = [
    {
      id: 1,
      name: "Avengers: Endgame",
      city: "Mumbai",
      price: 300,
      date: "2025-09-10",
      photoUrl: "https://images.unsplash.com/photo-1542204165-ef9b2b37f2f2",
      categories: ["Action", "Adventure"]
    },
    {
      id: 2,
      name: "The Batman",
      city: "Pune",
      price: 250,
      date: "2025-09-12",
      photoUrl: "https://images.unsplash.com/photo-1606112219348-204d7d8b94ee",
      categories: ["Action", "Thriller"]
    },
    {
      id: 3,
      name: "Inception",
      city: "Delhi",
      price: 280,
      date: "2025-09-15",
      photoUrl: "https://images.unsplash.com/photo-1505685296765-3a2736de412f",
      categories: ["Sci-Fi", "Thriller"]
    }
  ];

  // Filters
  locationFilter: string = '';
  dateFilter: string = '';
  sortBy: string = 'recommended';
  searchText: string = '';
  filteredMovies: Movie[] = [];

  // Booking
  showBooking: boolean = false;
  selectedMovie: Movie | null = null;
  bookingData: BookingData = {
    date: '',
    tickets: 1
  };
  showToast: boolean = false;

  ngOnInit(): void {
    this.filteredMovies = [...this.movies];
  }

  applyFilters(): void {
    this.filteredMovies = this.movies.filter(m => {
      if (this.locationFilter &&
          !m.city.toLowerCase().includes(this.locationFilter.toLowerCase())) return false;
      if (this.dateFilter && m.date !== this.dateFilter) return false;
      if (this.searchText &&
          !m.name.toLowerCase().includes(this.searchText.toLowerCase())) return false;
      return true;
    });
    this.sortMovies();
  }

  sortMovies(): void {
    switch(this.sortBy) {
      case 'priceLow':
        this.filteredMovies.sort((a, b) => a.price - b.price);
        break;
      case 'priceHigh':
        this.filteredMovies.sort((a, b) => b.price - a.price);
        break;
      case 'date':
        this.filteredMovies.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        break;
      default:
        this.filteredMovies.sort((a, b) => a.id - b.id);
    }
  }

  showBookingCard(movie: Movie): void {
    this.selectedMovie = movie;
    this.showBooking = true;
    this.bookingData.date = movie.date;
    this.bookingData.tickets = 1;
  }

  closeBooking(): void {
    this.showBooking = false;
    this.selectedMovie = null;
  }

  getTotal(): number {
    if (!this.selectedMovie) return 0;
    return this.selectedMovie.price * this.bookingData.tickets;
  }

  confirmBooking(): void {
    if (!this.selectedMovie) return;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
      this.closeBooking();
    }, 3000);
  }
}
