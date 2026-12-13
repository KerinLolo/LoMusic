import ApiServer from "./server";
import type { User } from "../../models/api/auth";
import { HTTPError } from "ky";
export default class AuthApi {
public static async login({ name, password }: User): Promise<boolean> {
  try {
    return await ApiServer.post<boolean>("/api/auth/login", {
      name,
      password,
    });
  } catch (error) {
    if (
      error instanceof HTTPError &&
      (error.response.status === 400 || error.response.status === 401)
    ) {
      return false;
    }

    throw error;
  }
}
}
