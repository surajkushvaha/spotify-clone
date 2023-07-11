import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchComponent } from './search/search.component';
import { ExploreComponent } from './explore/explore.component';



@NgModule({
  declarations: [
    SearchComponent,
    ExploreComponent
  ],
  imports: [
    CommonModule
  ]
})
export class SearchModule { }
