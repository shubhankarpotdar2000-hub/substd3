import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {

  constructor(
  
  ) { }

  spinnerstatusSub$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false)
  spinnerstatusObs$: Observable<boolean> = this.spinnerstatusSub$.asObservable()

  setspinnerstatus(flag: boolean){
    this.spinnerstatusSub$.next(flag)
  }


 
}
