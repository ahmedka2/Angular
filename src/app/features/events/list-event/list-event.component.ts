import { Component, OnInit, OnDestroy } from '@angular/core';
import { Event } from '../../../model/event';
import { EventsService } from '../services/events.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-list-event',
  templateUrl: './list-event.component.html',
  styleUrl: './list-event.component.css'
})
export class ListEventComponent implements OnInit, OnDestroy {
  events: Event[] = [];
  searchTerm: string = '';
  private eventsSubscription?: Subscription;

  constructor(private eventsService: EventsService) {}

  ngOnInit() {
    this.eventsSubscription = this.eventsService.getEvents().subscribe(events => {
      this.events = events;
    });
    this.searchTerm = '';
  }

  ngOnDestroy() {
    if (this.eventsSubscription) {
      this.eventsSubscription.unsubscribe();
    }
  }

  // Méthode pour ajouter un like
  likeEvent(event: Event): void {
    this.eventsService.likeEvent(event.id);
  }

  // Vérifier si un événement est expiré
  isEventExpired(event: Event): boolean {
    return this.eventsService.isEventExpired(event);
  }

  // Filtrer les événements par titre et lieu
  get filteredEvents(): Event[] {
    return this.eventsService.filterEvents(this.events, this.searchTerm);
  }
}
