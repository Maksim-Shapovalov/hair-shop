import axios from "axios";

/**
 * Относительный `/api` в браузере ок (склеивается с origin).
 * В RSC/Node при запросе axios падает с Invalid URL — нужен абсолютный base.
 */
function resolveBaseURL(): string {
  const raw = process.env.NEXT_PUBLIC_API_URL ?? "/api";
  if (raw.startsWith("http://") || raw.startsWith("https://")) {
    return raw.replace(/\/$/, "");
  }
  if (typeof window === "undefined") {
    const origin =
      process.env.NEXT_PUBLIC_APP_URL ??
      `http://localhost:${process.env.PORT ?? "3000"}`;
    return `${origin.replace(/\/$/, "")}${raw.startsWith("/") ? raw : `/${raw}`}`;
  }
  return raw;
}

export const axiosInstance = axios.create({
  baseURL: resolveBaseURL(),
});
