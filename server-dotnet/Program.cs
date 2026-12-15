namespace LoMusic.Server
{
    using System;
    using LoMusic.Auth;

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
            Login.login(app);
            app.Run();
        }
    }
}
