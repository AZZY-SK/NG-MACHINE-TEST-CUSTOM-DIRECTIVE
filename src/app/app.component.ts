
import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { students } from './const/student';
import { istd } from './model/student';


@Component({
  selector: 'app-root',
  // standalone: false,
  // imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})

export class AppComponent {

  // title = 'basic';

  // students: istd[] = students;

  @ViewChild('input')input!:ElementRef<HTMLInputElement>
  onsubmit(){
      this.input.nativeElement.value=''
  }

}
