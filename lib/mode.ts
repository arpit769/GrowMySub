export type Mode = "local" | "postgres" | "formspree";

export function applicationMode(): Mode {
  const mode = process.env.APPLICATION_MODE;
  if (!mode) return process.env.NODE_ENV === "development" ? "local" : "formspree";
  if (mode === "local" || mode === "postgres" || mode === "formspree") return mode;
  throw new Error("Unknown APPLICATION_MODE");
}
