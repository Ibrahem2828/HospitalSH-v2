import { Injectable } from "@nestjs/common";

@Injectable()
export class HealthService {
  getHealth() {
    return {
      app: "api",
      status: "ok",
      phase: 1,
      database: "not_configured",
      supabase: "not_configured"
    } as const;
  }
}
