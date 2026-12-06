// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { state } from "./stack";

export default async function teardown(): Promise<void> {
  try {
    process.kill(state().pid, "SIGTERM");
  } catch {
    // already gone
  }
}
