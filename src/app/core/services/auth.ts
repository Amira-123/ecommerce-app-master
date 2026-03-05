import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { registerRes } from '../model/auth/register-res';
import { registerReq } from '../model/auth/register-req';
import { HttpClient } from '@angular/common/http';
import { enviroments } from '../../../enviroments/enviroments';

@Injectable({
  providedIn: 'root',
  
})
export class Auth {
    constructor(private httpClient:HttpClient){}
    createUser(registerData:registerReq):Observable<registerRes>{
      return this.httpClient.post<registerRes>(`${enviroments.apiUrl}v1/users`,registerData)
    }
}
