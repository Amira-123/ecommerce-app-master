import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { confirmPasswordValidator } from '../../shared/confirmPass-valid';
import { Auth } from '../../core/services/auth';
import { registerReq } from '../../core/model/auth/register-req';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-register',
  imports: [ MatFormFieldModule,
  MatInputModule,
  MatIconModule,
  MatButtonModule,
FormsModule,ReactiveFormsModule,
CommonModule,
],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
 username!: FormControl;
  email!: FormControl;
  password!:FormControl;
  confirmPassword!:FormControl;
  registerainForm!:FormGroup;
  hide:boolean = true;
  constructor(private fb:FormBuilder,private authService:Auth){
    
  }

  ngOnInit(): void {
    this.initFormControl();
    this.initFormGroup();
  }
  initFormControl(){
    this.username=this.fb.control('',[Validators.required,Validators.minLength(3),Validators.maxLength(15)]);
     this.email=this.fb.control('',[Validators.required,Validators.email]);
     this.password=this.fb.control('',[Validators.required]);
     this.confirmPassword=this.fb.control('',[Validators.required]);
  }
  initFormGroup(){
     this.registerainForm=this.fb.group({
     username:this.username,
     email:this.email,
     password: this.password,
     confirmPassword:this.confirmPassword
     },{validator:[confirmPasswordValidator]})
  }
  // registerForm(){
  //   console.log(this.registerainForm.value)
  // }

  //  generic method to get control
 getControl(controlName: string){
  return this.registerainForm.get(controlName);
 }

 registerForm(data:registerReq){
  this.authService.createUser({
  "name": "Nicolas",
  "email": "nico@gmail.com",
  "password": "1234",
  "avatar": "https://picsum.photos/800"
}).subscribe({next:(data)=>{
    console.log(data)
  },error:(error)=>{
    console.log(error)
  }})
 }

}
