import { TabsPageComponent } from './features/tabs/pages/tabs-page/tabs-page.component';
import { UsersPageComponent } from './features/users/pages/users-page/users-page.component';
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'users', component: UsersPageComponent },
  { path: 'tabs', component: TabsPageComponent },
  { path: '', redirectTo: 'users', pathMatch: 'full' },
];
