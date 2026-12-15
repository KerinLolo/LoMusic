namespace LoMusic.Favorites
{
    using System;
    using System.Collections.Generic;
    using System.Linq;
    using System.Threading.Tasks;

    public class Favorites
    {
        private readonly List<string> _favorites = new();

        public void AddFavorite(string item)
        {
            if (!_favorites.Contains(item))
            {
                _favorites.Add(item);
            }
        }

        public void RemoveFavorite(string item)
        {
            _favorites.Remove(item);
        }

        public List<string> GetFavorites()
        {
            return _favorites.ToList();
        }
    }
}