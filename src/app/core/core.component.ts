import { Component } from '@angular/core';
import { SocialAccountsComponent } from "./components/social-accounts/social-accounts.component";
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { SharedModule } from '../shared/shared.module';

@Component({
  selector: 'app-core',
  imports: [CommonModule, RouterModule, SharedModule, SocialAccountsComponent],
  templateUrl: './core.component.html',
  styleUrl: './core.component.scss'
})
export class CoreComponent {

  constructor(public _Router :Router ) {
   
    
  }

}
