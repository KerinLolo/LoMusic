import ApiServer from "./server";
import type { User } from "../../models/api/auth";
import { HTTPError } from "ky";
export default class AuthApi {
  // 小白璃修改：注册结果在 ViewModel 转成表单可以直接使用的状态。
  public static async register({ name, password }: User): Promise<"success" | "duplicate" | "invalid"> {
    try {
      await ApiServer.post<boolean>("/api/auth/register", { name, password });
      return "success";
    } catch (error) {
      if (error instanceof HTTPError) {
        if (error.response.status === 409) return "duplicate";
        if (error.response.status === 400) return "invalid";
      }
      throw error;
    }
  }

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
