import { ApplicationConfig, Component, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideAnalytics, getAnalytics, ScreenTrackingService, UserTrackingService } from '@angular/fire/analytics';
import { provideStorage, getStorage } from '@angular/fire/storage';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';
import { firebaseConfig } from '../firebase-config';
import { AdminModuleModule } from './shared/admin-module/admin-module.module';
import { TranslateModuleModule } from './shared/translate-module/translate-module.module';

@Component({
  selector: 'app-root',
  template: `<h1>Firebase Standalone App</h1>`,
  standalone: true,
  imports: [],
})
export class AppComponent {}

export const appConfig: ApplicationConfig = {
  providers: [
    importProvidersFrom(TranslateModuleModule, AdminModuleModule),
    provideRouter(routes),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideFirestore(() => getFirestore()),
    provideAuth(() => getAuth()),
    provideAnimations(),
    provideAnalytics(() => getAnalytics()),
    provideStorage(() => getStorage()),
    ScreenTrackingService,
    UserTrackingService,
    MatSnackBarModule
  ],
};
