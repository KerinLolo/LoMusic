import ky, { type Options } from "ky";

export default class ApiServer {
  private static api = ky.create({
    timeout: 10000,
  });
 public static async sendRequest<T>(
  url: string,
  options: Options = {},
): Promise<T> {
  const response = await ApiServer.api(url, options);

  if (response.status === 204) {
    return null as T;
  }

  return response.json<T>();
}
  public static async get<T>(url: string, options: Options = {}): Promise<T> {
    return this.sendRequest<T>(url, { ...options, method: "GET" });
  }
  public static async post<T>(
    url: string,
    data?: unknown,
    options: Options = {},
  ): Promise<T> {
    return this.sendRequest<T>(url, { ...options, method: "POST", json: data });
  }
}
