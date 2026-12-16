import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TableComponent } from './shared/component/table/table.component';
import { ReactiveformComponent } from './shared/component/reactiveform/reactiveform.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {Creditcarddirective} from './custom directive/Creditcad.directive'
import {StyleDirective}from './custom directive/Style.directive'
import { AadhaarValidatorDirective } from './custom directive/Aadhaar.directive';
import { PanValidatorDirective } from './custom directive/Pan.directive';

@NgModule({
  declarations: [
    AppComponent,
    TableComponent,
    ReactiveformComponent,
    Creditcarddirective,
    StyleDirective,
    AadhaarValidatorDirective,
    PanValidatorDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
