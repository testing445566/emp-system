import { Component, OnInit } from "@angular/core";
import { IEodReports } from "src/app/helper/interface/IeodReport";
import { UserService } from "src/app/services/user/user.service";

@Component({
  selector: "app-end-of-day-repor",
  templateUrl: "./end-of-day-repor.component.html",
  styleUrls: ["./end-of-day-repor.component.scss"],
})
export class EndOfDayReporComponent implements OnInit {
  message: string = "Please add at least one task.";
  successAlertShow: boolean = false;
  dangerAlertShow: boolean = false;
  showUpdateList: boolean = false;
  editAlertShow: boolean = false;
  editReport: boolean = true;
  eodReport!: IEodReports;
  completedTasks: { value: string }[] = [];

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.getEodReport().subscribe({
      next: (res) => {
        console.log(res);
        this.eodReport = res;
        this.editAlertShow = res.editCount >= 1;
        this.showUpdateList = res.editCount >= 0;
        this.editReport = res.editCount < 0;
        this.showUpdateList = res.editCount >= 0;
        this.editAlertShow = res.editCount > 0;
        res.completedTasks.forEach((reportValue) => {
          this.completedTasks.push({ value: reportValue });
        });
      },
      error: () => {},
    });
  }

  addNewInput() {
    this.completedTasks.push({ value: "" });
  }

  editReportButton() {
    this.editReport = true;
    this.showUpdateList = false;
  }

  submitReports() {
    if (this.completedTasks.every((val) => val.value.trim() !== "")) {
      this.eodReport.completedTasks = (
        this.completedTasks.filter((val) => val.value !== "") as any
      ).map((val: any) => val.value) as any;
      this.eodReport.editCount = this.eodReport.editCount + 1;
      this.dangerAlertShow = false;
      this.editReport = false;
      this.showUpdateList = true;

      this.userService.postEodReport(this.eodReport).subscribe({
        next: (res) => {
          this.eodReport = res;
          this.editAlertShow = res.editCount > 0;
          this.successAlertShow = true;
          setTimeout(() => {
            this.successAlertShow = false;
          }, 1000);
        },
        error: () => {
          this.dangerAlertShow = true;
          setTimeout(() => {
            this.dangerAlertShow = false;
          }, 1000);
        },
      });
    } else {
      this.dangerAlertShow = true;
      this.message = "Please add at least one task.";
    }
  }
}
