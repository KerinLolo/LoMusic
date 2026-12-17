using LoMusic.Auth;
using LoMusic.Favorite;
namespace LoMusic.Server
{
    public class Programs
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);
            builder.Services.AddOpenApi();
            var app = builder.Build();
            if (app.Environment.IsDevelopment())
            {
                app.MapOpenApi();
            }
            Login.ToLogin(app);
            Favorites.AddFavorite(app);
            Favorites.CheckStatus(app);
            Favorites.DelFavorite(app);
            Favorites.GetFavorites(app);
            app.Run();
        }
    }
}
