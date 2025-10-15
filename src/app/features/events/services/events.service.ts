import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Event } from '../../../model/event';

@Injectable({
  providedIn: 'root'
})
export class EventsService {
  private eventsSubject = new BehaviorSubject<Event[]>([]);
  public events$ = this.eventsSubject.asObservable();

  constructor() {
    this.initializeEvents();
  }

  private initializeEvents(): void {
    const initialEvents: Event[] = [
      {
        id: 1,
        title: 'Angular Summit',
        description: 'Conference sur Angular et l\'ecosysteme front-end.',
        date: new Date('2025-11-10'),
        location: 'Tunis',
        price: 50,
        organizerId: 101,
        imageUrl: 'https://m.media-amazon.com/images/I/71vC4ryHjOL._UF1000,1000_QL80_.jpg',
        nbPlaces: 25,
        nbLikes: 0
      },
      {
        id: 2,
        title: 'Web Dev Days',
        description: 'Journee dediee aux frameworks web modernes.',
        date: new Date('2025-12-05'),
        location: 'Ariana',
        price: 30,
        organizerId: 102,
        imageUrl: 'https://cdn.dribbble.com/userupload/37287941/file/original-a59d13499667b765fb5aceb8b5d5bf0d.jpg',
        nbPlaces: 0,
        nbLikes: 3
      },
      {
        id: 3,
        title: 'TypeScript Workshop',
        description: 'Atelier pratique sur TypeScript et ses bonnes pratiques.',
        date: new Date('2025-11-20'),
        location: 'Sfax',
        price: 25,
        organizerId: 103,
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg',
        nbPlaces: 30,
        nbLikes: 5
      }
    ];
    
    this.eventsSubject.next(initialEvents);
  }

  // Get all events
  getEvents(): Observable<Event[]> {
    return this.events$;
  }

  // Get event by id
  getEventById(id: number): Observable<Event | undefined> {
    return new Observable(observer => {
      const currentEvents = this.eventsSubject.value;
      const event = currentEvents.find(e => e.id === id);
      observer.next(event);
      observer.complete();
    });
  }

  // Add like to an event
  likeEvent(eventId: number): void {
    const currentEvents = this.eventsSubject.value;
    const eventIndex = currentEvents.findIndex(e => e.id === eventId);
    
    if (eventIndex !== -1 && !this.isEventExpired(currentEvents[eventIndex])) {
      const updatedEvents = [...currentEvents];
      updatedEvents[eventIndex] = {
        ...updatedEvents[eventIndex],
        nbLikes: updatedEvents[eventIndex].nbLikes + 1
      };
      this.eventsSubject.next(updatedEvents);
    }
  }

  // Check if an event is expired
  isEventExpired(event: Event): boolean {
    const today = new Date();
    return event.date < today;
  }

  // Filter events by search term (title and location)
  filterEvents(events: Event[], searchTerm: string): Event[] {
    if (!searchTerm.trim()) {
      return events;
    }
    
    return events.filter(event => 
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // Add a new event
  addEvent(event: Omit<Event, 'id'>): void {
    const currentEvents = this.eventsSubject.value;
    const newId = Math.max(...currentEvents.map(e => e.id)) + 1;
    const newEvent: Event = { ...event, id: newId };
    
    this.eventsSubject.next([...currentEvents, newEvent]);
  }

  // Update an existing event
  updateEvent(updatedEvent: Event): void {
    const currentEvents = this.eventsSubject.value;
    const eventIndex = currentEvents.findIndex(e => e.id === updatedEvent.id);
    
    if (eventIndex !== -1) {
      const updatedEvents = [...currentEvents];
      updatedEvents[eventIndex] = updatedEvent;
      this.eventsSubject.next(updatedEvents);
    }
  }

  // Delete an event
  deleteEvent(eventId: number): void {
    const currentEvents = this.eventsSubject.value;
    const filteredEvents = currentEvents.filter(e => e.id !== eventId);
    this.eventsSubject.next(filteredEvents);
  }
}