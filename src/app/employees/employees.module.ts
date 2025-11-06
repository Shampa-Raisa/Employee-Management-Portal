import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";

import { EmployeesRoutingModule } from "./employees-routing.module";
import { EmployeesListComponent } from "./employees-list/employees-list.component";
import { EmployeeDetailsComponent } from "./employee-details/employee-details.component";  
import { AddEditEmployeeComponent } from "./add-edit-employee/add-edit-employee.component";

@NgModule({
  declarations: [
    EmployeesListComponent,
    EmployeeDetailsComponent,
    AddEditEmployeeComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    EmployeesRoutingModule
  ]
})
export class EmployeesModule {}
