namespace LoMusic.Sqlite
{
    using Microsoft.Data.Sqlite;
    public class LoSqlite
    {
        public enum SqlType
        {
            Insert,
            Update,
            Delete,
            Select
        }
        public enum TableType
        {
            Music,
            Users
        }
        private static readonly string dbPath = @"./data/favorites.db";
        private static readonly string connStr = $"Data Source={dbPath}";
        // 小白璃修改：保持原有四列顺序，新元数据追加在后面。
        private const string musicColumns = "id, music_name, music_url, image_url, music_name_native, artist_name_main, artist_name_native";
        public static int Execute(
            SqlType operation,
            IReadOnlyDictionary<string, object?> parameters,
            TableType table = TableType.Music)
        {
            var sql = (operation, table) switch
            {
                (SqlType.Insert, TableType.Music) =>
                    "INSERT INTO music (music_name, music_url, image_url, music_name_native, artist_name_main, artist_name_native) VALUES ($music_name, $music_url, $image_url, $music_name_native, $artist_name_main, $artist_name_native)",
                (SqlType.Update, TableType.Music) =>
                    "UPDATE music SET music_name = $music_name, music_url = $music_url, image_url = $image_url, music_name_native = $music_name_native, artist_name_main = $artist_name_main, artist_name_native = $artist_name_native WHERE id = $id",
                (SqlType.Delete, TableType.Music) =>
                    "DELETE FROM music WHERE id = $id",
                (SqlType.Insert, TableType.Users) =>
                    "INSERT INTO \"user\" (username, password) VALUES ($username, $password)",
                (SqlType.Update, TableType.Users) =>
                    "UPDATE \"user\" SET username = $username, password = $password WHERE id = $id",
                (SqlType.Delete, TableType.Users) =>
                    "DELETE FROM \"user\" WHERE id = $id",
                (SqlType.Select, _) => throw new ArgumentException("查询请使用 Query。", nameof(operation)),
                _ => throw new ArgumentException("不支持的数据库操作或表。")
            };
            using var connection = new SqliteConnection(connStr);
            connection.Open();
            using var command = CreateCommand(connection, sql, parameters);
            return command.ExecuteNonQuery();
        }
        public static List<T> Query<T>(
            Func<SqliteDataReader, T> mapRow,
            long? id = null,
            TableType table = TableType.Music)
        {
            var sql = (table, id.HasValue) switch
            {
                (TableType.Music, false) =>
                    $"SELECT {musicColumns} FROM music ORDER BY id",
                (TableType.Music, true) =>
                    $"SELECT {musicColumns} FROM music WHERE id = $id",
                (TableType.Users, true) =>
                    "SELECT id, username FROM \"user\" WHERE id = $id",
                (TableType.Users, false) =>
                    throw new ArgumentException("查询用户时必须指定 id。", nameof(id)),
                _ => throw new ArgumentOutOfRangeException(nameof(table))
            };

            var parameters = new Dictionary<string, object?>();
            if (id.HasValue)
            {
                parameters.Add("id", id.Value);
            }
            using var connection = new SqliteConnection(connStr);
            connection.Open();
            using var command = CreateCommand(connection, sql, parameters);
            using var reader = command.ExecuteReader();

            var rows = new List<T>();
            while (reader.Read())
            {
                rows.Add(mapRow(reader));
            }
            return rows;
        }
        // 小白璃修改：仅供后端登录验证使用，不把密码哈希放进通用 Query。
        internal static (long Id, string PasswordHash)? FindUserForLogin(string username)
        {
            const string sql = "SELECT id, password FROM \"user\" WHERE username = $username LIMIT 2";
            var parameters = new Dictionary<string, object?> { ["username"] = username };
            using var connection = new SqliteConnection(connStr);
            connection.Open();
            using var command = CreateCommand(connection, sql, parameters);
            using var reader = command.ExecuteReader();
            if (!reader.Read())
            {
                return null;
            }
            var user = (Id: reader.GetInt64(0), PasswordHash: reader.GetString(1));
            return reader.Read() ? null : user;
        }
        // 小白璃修改：查重和插入放在同一条写语句，避免并发注册同名用户。
        internal static bool TryRegisterUser(string username, string passwordHash)
        {
            const string sql = """
                INSERT INTO "user" (username, password)
                SELECT $username, $password
                WHERE NOT EXISTS (SELECT 1 FROM "user" WHERE username = $username)
                """;
            var parameters = new Dictionary<string, object?>
            {
                ["username"] = username,
                ["password"] = passwordHash,
            };
            using var connection = new SqliteConnection(connStr);
            connection.Open();
            using var command = CreateCommand(connection, sql, parameters);
            return command.ExecuteNonQuery() == 1;
        }
        internal static int DeleteFavoriteByUrl(string musicUrl)
        {
            const string sql = "DELETE FROM music WHERE music_url = $music_url";

            using var connection = new SqliteConnection(connStr);
            connection.Open();
            using var command = CreateCommand(connection, sql,
                new Dictionary<string, object?> { ["music_url"] = musicUrl });

            return command.ExecuteNonQuery();
        }
        internal static bool IsFavorited(string musicUrl)
        {
            const string sql = "SELECT 1 FROM music WHERE music_url = $music_url LIMIT 1";
            var parameters = new Dictionary<string, object?>
            {
                ["music_url"] = musicUrl, // 字典键不带 $，CreateCommand 会加
            };

            using var connection = new SqliteConnection(connStr);
            connection.Open();
            using var command = CreateCommand(connection, sql, parameters);
            using var reader = command.ExecuteReader();

            return reader.Read(); // 有一行就是已收藏，没行就是未收藏
        }
        private static SqliteCommand CreateCommand(
            SqliteConnection connection,
            string sql,
            IReadOnlyDictionary<string, object?> parameters)
        {
            var command = connection.CreateCommand();
            try
            {
                command.CommandText = sql;
                foreach (var (key, value) in parameters)
                {
                    command.Parameters.AddWithValue($"${key}", value ?? DBNull.Value);
                }
                return command;
            }
            catch
            {
                command.Dispose();
                throw;
            }
        }
    }
}
