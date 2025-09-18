import { Component, OnInit } from "@angular/core";
import { IPlannTask } from "src/app/helper/interface/IplanTask";
import { UserService } from "src/app/services/user/user.service";

@Component({
  selector: "app-plan-task",
  templateUrl: "./plan-task.component.html",
  styleUrls: ["./plan-task.component.scss"],
})
export class PlanTaskComponent implements OnInit {
  successAlertShow: boolean = false;
  dangerAlertShow: boolean = false;
  showUpdateList: Boolean = false;
  editAlertShow: boolean = false;
  editReport: boolean = true;
  plannTaskReport: IPlannTask = {} as IPlannTask;
  tasks: { value: string }[] = [];

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.getPlannTaskReport().subscribe({
      next: (res: IPlannTask) => {
        this.plannTaskReport = res;
        this.tasks = [];
        res.tasks.forEach((element: string) => {
          this.tasks.push({ value: element });
        });
        this.editReport = res.editCount < 0;
        this.showUpdateList = res.editCount >= 0;
      },
      error: () => {},
    });
  }

  addInputField(): void {
    this.tasks.push({ value: "" });
  }

  editPlanReport(): void {
    this.editReport = true;
    this.showUpdateList = false;
  }

  submitReport(): void {
    if (this.tasks.every((report) => report.value.trim() === "")) {
      this.dangerAlertShow = true;
      return;
    }
    this.dangerAlertShow = false;
    this.editReport = false;
    this.showUpdateList = true;
    this.plannTaskReport.tasks = this.tasks
      .filter((val: any) => val.value !== "")
      .map((val) => val.value);
    this.plannTaskReport.editCount = this.plannTaskReport.editCount + 1;
    this.userService.postPlanTaskReport(this.plannTaskReport).subscribe({
      next: (res) => {
        this.plannTaskReport = res;
        this.tasks = res.tasks.map((val) => ({ value: val }));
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
  }
}
