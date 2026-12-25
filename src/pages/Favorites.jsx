import React, { useContext } from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import Cards from "../components/Cards";
import { DataContext } from "../context/DataContext";
import { useFavorites } from "../context/FavoritesContext";

const Favorites = () => {
  const { products, loading } = useContext(DataContext);
  const { favoriteIds, toggleFavorite } = useFavorites();

  const favorites = products.filter((p) => favoriteIds.includes(p.id));
  const isLoading = loading && favoriteIds.length > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 pt-44 pb-20 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">My Favorites</h1>

      {isLoading ? (
        <p className="text-center py-10 text-gray-500">Loading...</p>
      ) : favorites.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          <Heart className="mx-auto mb-4 w-16 h-16" />
          <p>You have no favorites yet</p>
          <Link to="/products" className="inline-block mt-4 underline">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((product) => (
            <div key={product.id} className="max-w-xs">
              <Cards product={product} />
              <button
                onClick={() => toggleFavorite(product.id)}
                className="mt-3 w-full flex items-center justify-center gap-2 text-red-500 hover:text-red-600"
              >
                <Heart className="w-5 h-5 fill-red-500" />
                Remove from Favorites
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
