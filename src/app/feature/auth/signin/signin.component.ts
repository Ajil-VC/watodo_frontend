
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { AuthService } from '../../../services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-signin',
  imports: [RouterLink, FormsModule],
  templateUrl: './signin.component.html',
  styleUrl: './signin.component.css'
})
export class SigninComponent {

  email: string = '';
  password: string = '';
  authService = inject(AuthService);
  toast = inject(ToastrService);

  signIn() {
console.log(this.email, this.password);
    if (!this.email || !this.password) {
      this.toast.error('Provide email and password');
      return;
    }

    this.authService.signIn(this.email, this.password).subscribe({
      next(res) {
        if (res.status) {
          console.log(res)
        }
      }
    })
  }
}
