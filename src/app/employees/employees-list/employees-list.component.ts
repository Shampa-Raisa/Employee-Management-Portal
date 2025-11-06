import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from '../employee.model';
import { EmployeesService } from '../employees.service';

@Component({
  selector: 'app-employees-list',
  templateUrl: './employees-list.component.html',
  styleUrls: ['./employees-list.component.css']
})
export class EmployeesListComponent implements OnInit {
  employees: Employee[] = [];

  constructor(private employeesService: EmployeesService, private router: Router) { }

  ngOnInit(): void {
    //json server theke data fetch
    this.employeesService.getEmployees().subscribe(data =>
    {
      this.employees = data;
    });
  }

  addEmployee() {
    this.router.navigate(['/employees/add-employee']);
  }
  editEmployee(id: number) {
    this.router.navigate([`/employees/edit-employee/${id}`]);
  }
  viewEmployee(id: number) {
    this.router.navigate([`/employees/employees/${id}`]);
  }
  deleteEmployee(id: number) {
    if (confirm("Are you sure to delete this employee?")) {
      this.employeesService.deleteEmployee(id).subscribe(() => {
        this.employees = this.employees.filter(emp => emp.id !== id);
      });
    }
  }


}
