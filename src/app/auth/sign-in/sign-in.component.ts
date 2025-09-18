import { Component, ElementRef, ViewChild } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { HotToastService } from "@ngneat/hot-toast";
import { AuthService } from "src/app/services/auth/auth.service";
import { LocalstorageService } from "src/app/services/localstorage.service";
import { CheckUserService } from "src/app/services/user-role/check-user.service";

@Component({
  selector: "app-sign-in",
  templateUrl: "./sign-in.component.html",
  styleUrls: ["./sign-in.component.scss"],
})
export class SignInComponent {
  signIn!: FormGroup;
  submit: boolean = false;
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private toast: HotToastService,
    private router: Router,
    private localstorageService: LocalstorageService,
    private checkUserService: CheckUserService
  ) {}

  ngOnInit(): void {
    this.signIn = this.fb.group({
      email: new FormControl(
        "",
        Validators.compose([Validators.required, Validators.email])
      ),
      password: new FormControl("", Validators.compose([Validators.required])),
    });
  }
  get form() {
    return this.signIn.controls;
  }

  userLogin(): void {
    if (this.signIn.invalid) {
      this.signIn.markAllAsTouched();
      return;
    }
    this.authService.loginUser(this.signIn.value).subscribe({
      next: (res: any) => {
        this.localstorageService.localStorageSetItem("authToken", res.token);
        this.localstorageService.localStorageSetItem(
          "userRole",
          JSON.stringify(res.userRols)
        );
        this.checkUserService.userRole.next(res.userRols);
      },
      error: (rej) => {
        this.toast.warning("Network problem.");
      },
    });
  }

  setDemoUser(action: string) {
    switch (action) {
      case "admin":
        this.signIn.patchValue({
          email: "admin@gmail.com",
          password: "Admin@123",
        });
        break;
      case "user":
        this.signIn.patchValue({
          email: "john.doe@company.com",
          password: "Test@123",
        });
        break;
    }
  }
}
