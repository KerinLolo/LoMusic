namespace LoMusic.Auth
{
	using System.Security.Cryptography;
	using System.Text;
	using LoMusic.Sqlite;
	public record LoginRequest(string Name, string Password);
	public class Login
	{
		public static void login(WebApplication app)
		{
			app.MapPost("/api/auth/login", (LoginRequest request) =>
			{
				var hash = HashHelper.ComputeHash(request.Password);
				var user = LoSqlite.FindUserForLogin(request.Name);
				if (hash == user?.PasswordHash&&user?.Id!=null)
				{
					return Results.Ok(true);
				}
				else
				{
					return Results.BadRequest("Invalid username or passwords");
				}
			}
			);
		}
	}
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
}