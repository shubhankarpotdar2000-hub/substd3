import { formatCurrency } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Ist } from 'src/app/models/std';
import { StdService } from 'src/app/services/std.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
isInEditMode :boolean = false

stdForm !: FormGroup

editidstd !: String

  constructor(
    private stdservice : StdService
  ) { }

  ngOnInit(): void {
    this.createstdForm();
    this.onEditstd();
    
  }

  createstdForm(){
    this.stdForm = new FormGroup({
      name: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required]),
      class: new FormControl(null, [Validators.required]),
      city: new FormControl(null,Validators.required)
    })
  }


  onstdAdd(){
    if(this.stdForm.valid){
    let obj = this.stdForm.value
      console.log(this.stdForm.value);
      
      this.stdservice.addstd(obj).subscribe({
        next: data =>{
         
          this.stdForm.reset()
          this.stdservice.addstdSub({
            ...obj,
            id: data.name
          })

        }
      })
    }
  }

  onEditstd(){
    this.stdservice.editstdObs$.subscribe(std =>{
      if(std){
        this.editidstd = std.id
        this.isInEditMode = true
        this.stdForm.patchValue(std)
      }
    })
  }

  onUpdatestd(){
    if(this.stdForm.valid){
      let UPDATED_OBJ : Ist = {
        ...this.stdForm.value,
        id : this.editidstd
      }
      this.stdservice.updatestd(UPDATED_OBJ).subscribe({
        next: data =>{
          this.stdForm.reset()
          this.isInEditMode = false
          this.stdservice.updatestd(data)

        },
        error: err=>{
          console.log(err)
        }
      })
    }
  }

  

}
