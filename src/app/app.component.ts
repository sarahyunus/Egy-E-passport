import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShellComponent } from './layouts/shell/shell.component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ShellComponent],
  template: `<app-shell></app-shell>`,
  styleUrl: './app.component.css',
})
export class AppComponent {}
