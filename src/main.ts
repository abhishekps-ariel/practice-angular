import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/core/app.config';
import { AppComponent } from './app/core/app';
import { provideRouter } from '@angular/router';


bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
