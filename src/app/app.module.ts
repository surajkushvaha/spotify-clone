import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { BottomPlayerComponent } from './components/bottom-player/bottom-player.component';
import { SongDetailComponent } from './components/bottom-player/song-detail/song-detail.component';
import { MediaPlayerComponent } from './components/bottom-player/media-player/media-player.component';
import { TopbarComponent } from './components/topbar/topbar.component';

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    BottomPlayerComponent,
    SongDetailComponent,
    MediaPlayerComponent,
    TopbarComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
