import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ist } from 'src/app/models/std';
import { StdService } from 'src/app/services/std.service';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { MatIconRegistry } from '@angular/material/icon';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
@Input() sInfo!: Ist[]
  constructor(
    private stdservice : StdService,
    private _matdialog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  onRemovestd(id: string){
   let matconfig = new MatDialogConfig
   matconfig.data =  `Are you sure you want to remove this student with id ${id}?`
   matconfig.width = '400px'

   let matref = this._matdialog.open(GetconfirmComponent,matconfig)
   .afterClosed().subscribe((res)=>{
    if(res){
      this.stdservice.removestd(id).subscribe({
        next: data =>{
          // let getIndex = this.sInfo.findIndex(t =>t.id === data.id)
          // this.sInfo.splice(getIndex, 1)
          this.stdservice.setremovestd(id)

        }
      })
    }
   })
  }

  onedit(std: Ist){
    this.stdservice.editstd(std)
  }

}
