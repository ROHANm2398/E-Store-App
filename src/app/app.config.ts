import { ApplicationConfig } from '@angular/core';
import { provideRouter, RouterModule } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { HttpClient, withFetch } from '@angular/common/http';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
 import { authInterceptor } from './interceptors/auth.interceptor';
export const appConfig: ApplicationConfig = {

 providers: [
  provideRouter(routes),
  provideClientHydration(),
  HttpClient,
  provideHttpClient(
    withFetch(), // 👈 Add this line
    withInterceptors([authInterceptor])
  )
]
}
