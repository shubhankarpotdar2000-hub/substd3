import { Component, OnInit } from '@angular/core';
import { Ist } from 'src/app/models/std';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { StdService } from 'src/app/services/std.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
stArr : Ist[] =[]
  constructor(
    private _stdservice: StdService,
    private _snackbar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.onAddstd();
    this.onRemove();
    this.onUpdatestd()

    this._stdservice.fetchallstd().subscribe({
      next: data =>{
        this.stArr = data 
        console.log(data)
      }
    })
  }

  onAddstd(){
    this._stdservice.addstdObs$.subscribe({
      next: data =>{
        this.stArr.unshift(data)
        this._snackbar.startsnackbar(`the student with id ${data.id} is added successfully`)
      }
    })
  }

  onRemove(){
    this._stdservice.removestdObs$.subscribe(std =>{
      let getIndex = this.stArr.findIndex(t =>t.id === std)
      this.stArr.splice(getIndex, 1)
        
      
    })
  }

  onUpdatestd(){
    this._stdservice.updatestdObs$.subscribe(std=>{
      let getIndex = this.stArr.findIndex(t =>t.id === std.id)
      this.stArr[getIndex] = std
      this._snackbar.startsnackbar(`The student with id ${std.id} is updated successfully`)

    })
  }

  



}
