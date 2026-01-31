import { Routes } from '@angular/router';
import { authGuard } from './shared/guards/auth.guard';

export const routes: Routes = [
       {path:'', loadChildren:()=> import('./core/core.module').then(m=>m.CoreModule),  canActivate: [authGuard],},
       {path:'auth', loadChildren: () => import('./Auth/auth.module').then(m => m.AuthModule)}
];
