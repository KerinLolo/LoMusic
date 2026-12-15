import type { FavoriteItem } from "@/models/api/favorits";
import ApiServer from "@/viewmodles/api/server";
export class FavoritesApi {
  public static makeFavoriteItem(
    id: number,
    musicName: string,
    musicUrl: string,
    imageUrl: string,
  ): FavoriteItem {
    return {
      id,
      musicName,
      musicUrl,
      imageUrl,
    };
  }
  public static async setFavoriteItem(item: FavoriteItem): Promise<void> {
    await ApiServer.post<boolean>("/api/favorites", { item });
  }
}
