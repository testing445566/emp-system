import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class LocalstorageService {
  constructor() {}

  localStorageSetItem(key: string, value: any): void {
    localStorage.setItem(key, value);
  }

  localStorageGetItem(key: string): string {
    return localStorage.getItem(key) as string;
  }
}
