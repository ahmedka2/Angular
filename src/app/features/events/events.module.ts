import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { EventsRoutingModule } from './events-routing.module';
import { EventsComponent } from './events.component';
import { ListEventComponent } from './list-event/list-event.component';
import { EventDetailComponent } from './event-detail/event-detail.component';

@NgModule({
  declarations: [
    EventsComponent,
    ListEventComponent,
    EventDetailComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    EventsRoutingModule
  ]
})
export class EventsModule { }
