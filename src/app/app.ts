
import { Navbar } from './components/navbar/navbar';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { About } from './components/about/about';

import { Home } from './components/home/home';

import { Portfolio } from './components/portfolio/portfolio';
import { Contact } from "./components/contact/contact";
import { Footer } from "./components/footer/footer";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Navbar, About, Portfolio, Contact, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('firstapp');
}
