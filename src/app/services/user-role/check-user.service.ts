import { LocalstorageService } from "src/app/services/localstorage.service";
import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { Router } from "@angular/router";
import { IRoleUser } from "src/app/helper/interface/IuserRole";

@Injectable({
  providedIn: "root",
})
export class CheckUserService {
  date = this.getLiveDate();
  userRole = new BehaviorSubject<IRoleUser>({
    name: "John doe",
    createdAt: "mm/dd/yyyy",
    role: "",
    isAdmin: false,
    curentDate: "mm/dd/yyyy",
  });

  constructor(
    private router: Router,
    private localstorageService: LocalstorageService
  ) {
    const userRole: any =
      this.localstorageService.localStorageGetItem("userRole");
    if (userRole) {
      this.userRole.next(JSON.parse(userRole));
    }
  }

  getLiveDate() {
    const date = new Date();
    const day = date.getDate();
    const month = date.getMonth();
    const year = date.getFullYear();
    return `${day}/${month + 1}/${year}`;
  }
}
