import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Event } from '../../../model/event';
import { EventsService } from '../services/events.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrl: './event-detail.component.css'
})
export class EventDetailComponent implements OnInit, OnDestroy {
  eventId!: number;
  event?: Event;
  isLoading = true;
  private eventSubscription?: Subscription;

  constructor(
    private route: ActivatedRoute, 
    private router: Router,
    private eventsService: EventsService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      // no id provided, go back to list
      this.goBack();
      return;
    }
    this.eventId = +id;
    
    // Fetch the actual event details from the service
    this.eventSubscription = this.eventsService.getEventById(this.eventId).subscribe(event => {
      if (event) {
        this.event = event;
      } else {
        // Event not found, go back to list
        this.goBack();
      }
      this.isLoading = false;
    });
  }

  ngOnDestroy(): void {
    if (this.eventSubscription) {
      this.eventSubscription.unsubscribe();
    }
  }

  // Check if event is expired
  isEventExpired(): boolean {
    return this.event ? this.eventsService.isEventExpired(this.event) : false;
  }

  // Like the event
  likeEvent(): void {
    if (this.event && !this.isEventExpired()) {
      this.eventsService.likeEvent(this.event.id);
    }
  }

  goBack() {
    this.router.navigate(['/events']);
  }
}
