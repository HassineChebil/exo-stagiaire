import { Component } from '@angular/core';

@Component({
  selector: 'app-bio',
  imports: [
  ],
  templateUrl: './bio.html',
  styleUrl: './bio.css'
})
export class Bio {
  showMore = false;

  toggleMore() {
    this.showMore = !this.showMore;
  }
}
