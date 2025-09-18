import { Component, OnInit } from "@angular/core";
import { IEodReports } from "src/app/helper/interface/IeodReport";
import { IRoleUser } from "src/app/helper/interface/IuserRole";
import { AdminService } from "src/app/services/admin/user/admin.service";
import { CheckUserService } from "src/app/services/user-role/check-user.service";
import { UserService } from "src/app/services/user/user.service";
@Component({
  selector: "app-dashboard",
  templateUrl: "./dashboard.component.html",
  styleUrls: ["./dashboard.component.scss"],
})
export class DashboardComponent implements OnInit {
  // employee variable
  userRole!: IRoleUser;
  isAdmin!: boolean;
  header!: string;
  subHeading!: string;
  taskPlanned: string = "Pending";
  eodReport: string = "Pending";
  weeklyReport: number = 0;
  avgWorkingHoures: number = 0;
  resentActivity: any = [];

  // admin varable
  totalEmployees: number = 0;
  todaySubmissions: number = 0;
  pendingReports: number = 0;
  weeklyCompliancesReports = [];
  complianceRateReport: any = [];
  tasksPlanned: number = 0;
  reportsSubmitted: number = 0;
  daysName: string[] = [];
  constructor(
    private checkUserService: CheckUserService,
    private userService: UserService,
    private adminService: AdminService
  ) {}

  convertDate(value: Date) {
    const date = new Date(value);
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  ngOnInit(): void {
    this.userService.getDashboardData().subscribe({
      next: (e) => {
        this.isAdmin = e.isAdmin;
        if (this.isAdmin) {
          this.totalEmployees = e.totalEmployeeCount;
          this.todaySubmissions = e.todayPlanSubmittedCount;
          this.pendingReports = e.totalEmployeeCount;
          this.weeklyCompliancesReports;
          this.complianceRateReport;
          this.tasksPlanned = e.todayPlanSubmittedCount;
          this.reportsSubmitted = e.totalEmployeeCount;
          this.daysName;
        } else {
          this.userRole = e.userRole;
          this.header = e.header;
          this.subHeading = e.subHeading;
          this.taskPlanned = e.taskPlanned;
          this.eodReport = e.eodReport;
          this.weeklyReport = e.weeklyReport;
          this.avgWorkingHoures = e.avgWorkingHoures;
          this.resentActivity = [
            ...e.resentActivity.eodReports,
            ...e.resentActivity.planReports,
          ];
        }
      },
    });
  }
}
