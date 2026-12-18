import type { FavoriteItem } from "@/models/api/favorits";
import ApiServer from "@/viewmodles/api/server";
export class FavoritesApi {
  public static makeFavoriteItem(
    musicName: string,
    musicUrl: string,
    imageUrl: string,
    artistNameMain: string,
    artistNameNative: string|null=null,
    musicNameNative: string|null=null,
    id: number|null=null,
  ): FavoriteItem {
    return {
      musicName,
      musicUrl,
      imageUrl,
      artistNameMain,
      artistNameNative,
      musicNameNative,
      id,
    };
  }
  public static async setFavoriteItem(item: FavoriteItem){
    console.log("发送收藏请求:", item);
    try{
      await ApiServer.post<{message:string}>("/api/favorites/set", item);
    }catch(error){
      console.error("收藏请求失败:", error);
    }
  }
  public static async delFavoriteItem(item: FavoriteItem){
    console.log("发送取消收藏请求:", item);
    try{
      await ApiServer.post<{message:string}>("/api/favorites/del", item);
    }catch(error){
      console.error("取消收藏请求失败:", error);
    }
  }
  public static async getFavoriteItems(): Promise<FavoriteItem[]> {
    try {
      const response = await ApiServer.get<FavoriteItem[]>("/api/favorites/get");
      return response;
    } catch (error) {
      console.error("获取收藏列表失败:", error);
      throw error;
    }
  }
  public static async isFavorited(musicUrl: string): Promise<boolean> {
    try {
      const response = await ApiServer.get<{ isFavorited: boolean }>(
        `/api/favorites/status?musicUrl=${encodeURIComponent(musicUrl)}`,
      );
      return response.isFavorited;
    } catch (error) {
      console.error("检查收藏状态失败:", error);
      throw error;
    }
  }
}
