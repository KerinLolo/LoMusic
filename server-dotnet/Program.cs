namespace LoMusic.Server
{
using System;
using System.Security.Cryptography;
using System.Text;
public record LoginRequest(string Name, string Password);
public class HashHelper
{
    public static string ComputeHash(string input)
        {
            byte[] bytes = SHA256.HashData(Encoding.UTF8.GetBytes(input));

            StringBuilder builder = new();
            for (int i = 0; i < bytes.Length; i++)
            {
                builder.Append(bytes[i].ToString("x2"));
            }
            return builder.ToString();
        }
    }
    class Programs
    {
        public static void Main(string[] args)
        {
            var hash = HashHelper.ComputeHash("123456");
            Console.WriteLine($"Hash of '123456': {hash}");
            var builder = WebApplication.CreateBuilder(args);

            builder.Services.AddOpenApi();

            var app = builder.Build();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.MapOpenApi();
            }

            app.MapPost("/api/auth/login", (LoginRequest request) =>
            {
                if (request.Password == "123456")
                {
                    return Results.Ok(true);
                }
                else
                {
                    return Results.BadRequest("Invalid username or passwords");
                }
            }
            );    
            app.Run();
        }
    }
}
