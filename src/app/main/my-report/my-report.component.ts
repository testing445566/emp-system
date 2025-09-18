import { WeekDay } from "@angular/common";
import { Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import { IEodReports } from "src/app/helper/interface/IeodReport";
import { IPlannTask } from "src/app/helper/interface/IplanTask";
import { IWeeklyReports } from "src/app/helper/interface/IweeklyData";
import { UserService } from "src/app/services/user/user.service";

@Component({
  selector: "app-my-report",
  templateUrl: "./my-report.component.html",
  styleUrls: ["./my-report.component.scss"],
})
export class MyReportComponent implements OnInit {
  formDate!: any;
  toDate!: any;
  reportType!: any;
  search!: string;
  eodReprts: IEodReports[] = [];
  plannTask: IPlannTask[] = [];
  allReports: IWeeklyReports[] = [];
  totalSubMissions: number = 0;
  completeDays: number = 0;
  plannedTasks: number = 0;
  eodReports: number = 0;
  plannedOnly: number = 0;
  eodOnly: number = 0;
  curentDate =
    new Date().getFullYear() +
    "-" +
    String(new Date().getMonth() + 1).padStart(2, "0") +
    "-" +
    String(new Date().getDate()).padStart(2, "0");

  constructor(private userService: UserService) {}

  toggelButton(card: HTMLElement, svg: HTMLElement) {
    if (card.offsetHeight < 10) {
      card.style.padding = "1rem 1.5rem";
      card.style.height = card.scrollHeight + 40 + "px";
      card.style.borderTop = " 1px solid #e5e7eb";
      card.style.overflow = "none";

      svg.style.transform = "rotate(-180deg)";
    } else {
      card.style.height = "0px";
      card.style.padding = "0px";
      card.style.overflow = "hidden";
      card.style.borderTop = " 0px  solid #e5e7eb";
      svg.style.transform = "rotate(0deg)";
    }
  }

  ngOnInit(): void {
    this.userService.getUserPlannReports().subscribe({
      next: (res) => {
        this.plannTask = res;
        this.userService.getUserEodReports().subscribe({
          next: (res) => {
            this.eodReprts = res;
            this.getReports();
          },
        });
      },
    });
  }

  getReports(): void {
    console.log(this.formDate, this.toDate, this.reportType, this.search);
  }
}
