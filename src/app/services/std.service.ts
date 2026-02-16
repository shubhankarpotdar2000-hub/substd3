import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';
import { environment } from 'src/environments/environment';
import { Ist } from '../models/std';
import { SpinnerService } from './spinner.service';

@Injectable({
  providedIn: 'root'
})
export class StdService {

  constructor(
    private _http: HttpClient,
    private _spinner : SpinnerService
  ) { }

  BASE_URL : string = environment.BASE_URL
  STUDENT_URL  : string = `${this.BASE_URL}/student.json`


  private addstdsub$: Subject<Ist> = new Subject<Ist>()
  addstdObs$: Observable<Ist> = this.addstdsub$.asObservable()

  private removestdSub$: Subject<string> = new Subject<string>()
  removestdObs$: Observable<string> = this.removestdSub$.asObservable()

  private editstdSub$: Subject<Ist> = new Subject<Ist>()
  editstdObs$: Observable<Ist> = this.editstdSub$.asObservable()

  private updatestdSub$: Subject<Ist> = new Subject<Ist>()
  updatestdObs$: Observable<Ist> = this.updatestdSub$.asObservable()



  setremovestd(s: string){
    this.removestdSub$.next(s)
  }



  fetchallstd():Observable<Ist[]>{
    return this._http.get<Ist>(this.STUDENT_URL).pipe(
      map((obj: any) =>{
        let stdArr : Ist[] =[]
          for (const key in obj) {
          stdArr.push({
            ...obj[key],
            id: key
          })
            
            
          }
          return stdArr
        
      })
    )
  }

  addstd(std: Ist): Observable<Ist>{
    return  this._http.post<Ist>(this.STUDENT_URL,std)
  }
  addstdSub(std: Ist){
    this.addstdsub$.next(std)
  }


  removestd(id: string): Observable<any>{
    let REMOVE_URL : string = `${this.BASE_URL}/student/${id}.json`
    return this._http.delete(REMOVE_URL)
  }

  editstd(std: Ist){
    return this.editstdSub$.next(std)
  }

  updatestd(std: Ist): Observable<Ist> {
    let UPDATE_URL = `${this.BASE_URL}/student/${std.id}.json`
    return this._http.patch<Ist>(UPDATE_URL, std).pipe(
      map(()=>{
        this.updatestdSub$.next(std)
        return std
      })
    )
  }
}
