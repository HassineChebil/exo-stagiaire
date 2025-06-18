import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-message-form',
  imports: [
    FormsModule
  ],
  templateUrl: './message-form.html',
  styleUrl: './message-form.css'
})
export class MessageForm {
  message = '';
  displayedMessage = '';

  onSubmit() {
    this.displayedMessage = this.message;
    this.message = '';
  }
}
