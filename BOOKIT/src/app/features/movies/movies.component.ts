import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Movie {
  id: number;
  name: string;
  city: string;
  price: number;
  date: string;  // YYYY-MM-DD
  photoUrl: string;
  categories?: string[];
}

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movies.component.html',
  styleUrl: './movies.component.css'
})
export class MoviesComponent {
   
     movies: Movie[] = [
    {
      id: 1,
      name: "Avengers: Endgame",
      city: "Mumbai",
      price: 350,
      date: "2025-09-10",
      photoUrl: "https://example.com/avengers.jpg",
      categories: ["Action", "Sci-Fi"]
    },
    {
      id: 2,
      name: "Interstellar",
      city: "Pune",
      price: 300,
      date: "2025-09-12",
      photoUrl: "https://example.com/interstellar.jpg",
      categories: ["Sci-Fi", "Drama"]
    }
  ];

  // Filters
  locationFilter: string = '';
  dateFilter: string = '';
  sortBy: string = 'recommended';
  searchText: string = '';

  filteredMovies: Movie[] = [];

  // Booking
  selectedMovie: Movie | null = null;
  showBooking: boolean = false;
  showToast: boolean = false;

  ngOnInit(): void {
    this.filteredMovies = [...this.movies];
  }

  applyFilters(): void {
    this.filteredMovies = this.movies.filter(m => {
      if (this.locationFilter && !m.city.toLowerCase().includes(this.locationFilter.toLowerCase())) {
        return false;
      }
      if (this.dateFilter && m.date !== this.dateFilter) {
        return false;
      }
      if (this.searchText && !m.name.toLowerCase().includes(this.searchText.toLowerCase())) {
        return false;
      }
      return true;
    });
    this.sortMovies();
  }

  sortMovies(): void {
    switch (this.sortBy) {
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

 openBooking(movie: Movie) {
  this.selectedMovie = movie;
  this.showBooking = true;
}

  closeBooking() {
    this.showBooking = false;
    this.selectedMovie = null;
  }

  confirmBooking() {
    if (!this.selectedMovie) return;
    this.showToast = true;

    setTimeout(() => {
      this.showToast = false;
      this.closeBooking();
    }, 3000);
  }
}
