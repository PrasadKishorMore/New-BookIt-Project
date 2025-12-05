import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { HomeComponent } from './features/home/home.component';
import { EventListComponent } from './features/event/event-list/event-list.component';
import { EventDetailsComponent } from './features/event/event-details/event-details.component';
import { HotelListComponent } from './features/hotel/hotel-list/hotel-list.component';
import { MoviesComponent } from './features/movies/movies.component';
import { LibraryListComponent } from './features/library/library-list/library-list.component';

export const routes: Routes = [
      { path: '', redirectTo: 'login', pathMatch: 'full' }, // default route
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'home', component: HomeComponent },
  
  //event 
  { path: 'event-list', component: EventListComponent },
   { path: 'event-details/:id', component: EventDetailsComponent },

   //hotel

    { path: 'hotel-list', component: HotelListComponent},
   
    //movies
     { path: 'movies', component: MoviesComponent},

     //books
     { path: 'books', component: LibraryListComponent},


];

