import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { Router } from '@angular/router';
import { AdminService } from '../../services/admin';

@Component({
  selector: 'app-login',
  imports:[ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login implements OnInit {
  loginForm!: FormGroup;

    private fb: FormBuilder=inject(FormBuilder);
    private adminService: AdminService=inject(AdminService);
    private router: Router=inject(Router);


  ngOnInit(): void {
    this.loginForm = this.fb.group({
      id:['',[Validators.required]],
      email: ['',[Validators.required,Validators.email]],
      motDePasse: ['',[Validators.required,Validators.minLength(4)]],
    });
  }
  onSubmit(){
     const { id,email, motDePasse } = this.loginForm.value;
     this.adminService.login(id,email, motDePasse).subscribe((data)=>{
      if(data){
        this.router.navigate(['/monuments']);
      }else{
        alert('error')
      }
     })


  }

  // get emailControl() {
  //   return this.loginForm.get('email');
  // }
  // get idControl() {
  //   return this.loginForm.get('id');
  // }

  // get motDePasseControl() {
  //   return this.loginForm.get('motDePasse');
  // }

  // login() {
  //   if (this.loginForm.invalid) return;

  //   const { id,email, motDePasse } = this.loginForm.value;
  //   const success = this.adminService.login(id,email, motDePasse);

  //   if (success) {
  //     this.router.navigate(['/admin-dashboard']); // page admin
  //   } else {
  //     this.error = 'Email ou mot de passe incorrect';
  //   }
  // }

  // resetForm() {
  //   this.loginForm.reset();
  //   this.error = '';
  // }
}
