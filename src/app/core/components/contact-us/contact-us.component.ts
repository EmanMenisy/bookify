import { Component } from '@angular/core';
import emailjs from '@emailjs/browser';
import { ToastrService } from 'ngx-toastr';
import { AuthRoutingModule } from "../../../Auth/auth-routing.module";

@Component({
  selector: 'app-contact-us',
  imports: [AuthRoutingModule],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.scss'
})
export class ContactUsComponent {

constructor(private _ToastrService:ToastrService) {
  
}



  sendEmail(e: Event) {
  e.preventDefault();

  emailjs.sendForm(
    'service_74garzd',
    'template_0r0yq5x',
    e.target as HTMLFormElement,
    '3R2GxOuKbwvQyzDed'
  ).then(() => {
    this._ToastrService.success('your message send successfully')
  }).catch(() => {
       this._ToastrService.error('your message faild to send')
  });
}

}
