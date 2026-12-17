using LoMusic.Sqlite;
namespace LoMusic.Favorite
{
    // 小白璃修改：新字段对齐前端；取消收藏仍可只使用 URL。
    public record FavoriteItem(
        string MusicName, string MusicUrl, string ImageUrl,
        string? MusicNameNative = null, string ArtistNameMain = "", string? ArtistNameNative = null);
    public record FavoriteItemWithI(long Id, string MusicName, string MusicUrl, string ImageUrl);
    public class Favorites
    {
        public static void AddFavorite(WebApplication app)
        {
            app.MapPost("/api/favorites/set", (FavoriteItem item) =>
            {
                app.Logger.LogInformation($"Adding favorite item: {item.MusicName}, {item.MusicUrl}, {item.ImageUrl}");
                var isFavorited = LoSqlite.IsFavorited(item.MusicUrl);
                if (isFavorited)
                {
                    return Results.Problem("Item is already favorited.");
                }
                int i = LoSqlite.Execute(
                    LoSqlite.SqlType.Insert,
                    new Dictionary<string, object?>
                    {
                        ["music_name"] = item.MusicName,
                        ["music_url"] = item.MusicUrl,
                        ["image_url"] = item.ImageUrl,
                        ["music_name_native"] = item.MusicNameNative,
                        ["artist_name_main"] = item.ArtistNameMain ?? "",
                        ["artist_name_native"] = item.ArtistNameNative
                    },
                    LoSqlite.TableType.Music
                );
                if (i > 0)
                {
                    return Results.Ok(new { message = "Favorite item added successfully." });
                }
                else
                {
                    return Results.Problem("Failed to add favorite item.");
                }
            });
        }
        public static void DelFavorite(WebApplication app)
        {
            app.MapPost("/api/favorites/del", (FavoriteItem item) =>
            {
                app.Logger.LogInformation($"Deleting favorite item: {item.MusicName}, {item.MusicUrl}, {item.ImageUrl}");
                var i = LoSqlite.DeleteFavoriteByUrl(item.MusicUrl);
                if (i > 0)
                {
                    return Results.Ok(new { message = "Favorite item deleted successfully." });
                }
                else
                {
                    return Results.Problem("Failed to delete favorite item.");
                }
            });
        }
        public static void GetFavorites(WebApplication app)
        {
            app.MapGet("/api/favorites/get", () =>
            {
                app.Logger.LogInformation("Fetching favorite items.");
                var favorites = LoSqlite.Query(reader => new
                {
                    id = reader.GetInt64(0), // id
                    musicName = reader.GetString(1), // music_name
                    musicUrl = reader.GetString(2), // music_url
                    imageUrl = reader.GetString(3), // image_url
                    // 小白璃修改：SQLite NULL 对应前端的 null。
                    musicNameNative = reader.IsDBNull(4) ? null : reader.GetString(4),
                    artistNameMain = reader.GetString(5),
                    artistNameNative = reader.IsDBNull(6) ? null : reader.GetString(6)
                });
                return Results.Ok(favorites);
            });
        }
        public static void CheckStatus(WebApplication app)
        {
            app.Logger.LogInformation("Setting up /api/favorites/status endpoint.");
            app.MapGet("/api/favorites/status", (string musicUrl) =>
            {
                var isFavorited = LoSqlite.IsFavorited(musicUrl);
                return Results.Ok(new { isFavorited });
            });
        }
    }
}
