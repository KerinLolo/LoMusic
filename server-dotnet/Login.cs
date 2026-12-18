using System.Security.Cryptography;
using System.Text;
using LoMusic.Sqlite;
using Microsoft.AspNetCore.Identity;
namespace LoMusic.Auth
{

	public record LoginRequest(string Name, string Password);
	public class Login
	{
		public static void ToLogin(WebApplication app)
		{
			app.MapPost("/api/auth/login", (LoginRequest request) =>
			{
				if (string.IsNullOrEmpty(request.Name) || string.IsNullOrEmpty(request.Password))
				{
					return Results.BadRequest("Invalid username or passwords");
				}

				var user = LoSqlite.FindUserForLogin(request.Name);
				if (user is { } account && HashHelper.Verify(request.Name, account.PasswordHash, request.Password))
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

		// 小白璃修改：注册只写用户表，账号 ID 仍由 SQLite 分配。
		public static void ToRegister(WebApplication app)
		{
			app.MapPost("/api/auth/register", (LoginRequest request) =>
			{
				var name = request.Name?.Trim();
				var password = request.Password;
				if (string.IsNullOrEmpty(name) || name.Length > 64 ||
					string.IsNullOrWhiteSpace(password) || password.Length is < 8 or > 128)
				{
					return Results.BadRequest("Invalid username or password length");
				}

				var passwordHash = HashHelper.HashForRegistration(name, password);
				if (!LoSqlite.TryRegisterUser(name, passwordHash))
				{
					return Results.Conflict("Username already exists");
				}

				return Results.Ok(true);
			});
		}
	}
	public class HashHelper
	{
		private static readonly PasswordHasher<string> PasswordHasher = new();
		private const string IdentityPrefix = "identity:";

		// 小白璃修改：新账号用框架的密码哈希，保留旧 SHA-256 账号的登入兼容。
		internal static string HashForRegistration(string name, string password) =>
			IdentityPrefix + PasswordHasher.HashPassword(name, password);

		internal static bool Verify(string name, string storedHash, string password)
		{
			if (storedHash.StartsWith(IdentityPrefix, StringComparison.Ordinal))
			{
				return PasswordHasher.VerifyHashedPassword(name, storedHash[IdentityPrefix.Length..], password)
					!= PasswordVerificationResult.Failed;
			}

			return CryptographicOperations.FixedTimeEquals(
				Encoding.UTF8.GetBytes(storedHash), Encoding.UTF8.GetBytes(ComputeHash(password)));
		}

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
