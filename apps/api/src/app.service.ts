import { Injectable } from "@nestjs/common";

@Injectable()
export class AppService {
  getStatus() {
    return {
      app: "HospitalSH API",
      phase: 1,
      status: "ok"
    } as const;
  }
}
