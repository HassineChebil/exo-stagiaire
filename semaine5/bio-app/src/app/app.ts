import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Header} from './header/header';
import {Bio} from './bio/bio';
import {Contact} from './contact/contact';
import {Interests} from './interests/interests';
import {MessageForm} from './message-form/message-form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Bio, Interests, Contact, MessageForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
