import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './ui/navbar/navbar';
import { About } from "./ui/about/about";
import { Contact } from "./ui/contact/contact";
import { Service } from "./ui/service/service";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('singleview');
}
