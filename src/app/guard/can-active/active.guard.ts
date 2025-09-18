import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";

export const activeGuard: CanActivateFn = (route, state) => {
  debugger;
  const router = inject(Router);
  const user = localStorage.getItem("userRole");
  const routerPath = route.routeConfig?.path ?? "";
  const userRoute = ["auth"].includes(routerPath);
  if (user) {
    if (JSON.parse(user)) {
      router.navigate(["main"]);
      return true;
    } else {
      return true;
    }
  } else {
    if (!user && !userRoute) {
      localStorage?.removeItem("userRole");
      router.navigate(["auth"]);
      return true;
    } else {
      return true;
    }
  }
};
