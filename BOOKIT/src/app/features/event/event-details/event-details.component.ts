import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-event-details',
  imports: [RouterModule,CommonModule],
  standalone:true,
  templateUrl: './event-details.component.html',
  styleUrl: './event-details.component.css'
})
export class EventDetailsComponent {

    
    event: any;

    

  private events = [
    { id: 1, title: 'Music Concert', date: '2025-09-15', location: 'Pune', imageUrl: 'assets/events/music.jpg', description: 'A grand live music concert with famous artists.' },
    { id: 2, title: 'Startup Meetup', date: '2025-09-20', location: 'Mumbai', imageUrl: 'assets/events/startup.jpg', description: 'Networking session for entrepreneurs and investors.' }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.event = this.events.find(e => e.id === id);
  
  }

  bookEvent(event: any) {
  alert(`You booked: ${event.title}`);
}

}
