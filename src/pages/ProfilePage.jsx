// src/pages/ProfilePage.jsx
import React, { useEffect, useState } from "react";

export default function ProfilePage() {
  const [favorites, setFavorites] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    try {
      const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
      const storedReviews = JSON.parse(localStorage.getItem("userReviews")) || [];
      const storedMakanan = JSON.parse(localStorage.getItem("makananRecipes")) || [];
      const storedMinuman = JSON.parse(localStorage.getItem("minumanRecipes")) || [];

      setRecipes([...storedMakanan, ...storedMinuman]);
      setFavorites(storedFavorites);
      setReviews(storedReviews);
    } catch (err) {
      console.error("Error parsing localStorage data:", err);
    }
  }, []);

  const getRecipeName = (id) => {
    const recipe = recipes.find((r) => String(r.id) === String(id));
    return recipe ? recipe.name || recipe.title : "Resep tidak ditemukan";
  };

  return (
    <div className="p-4 md:p-8 pb-20 md:pb-8 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-orange-600 mb-6 text-center">
          Profil Pengguna
        </h1>

        {/* ===== FAVORIT ===== */}
        <div className="bg-white rounded-2xl shadow p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
            Resep Favorit
          </h2>
          {favorites.length > 0 ? (
            <ul className="space-y-2">
              {favorites.map((fav, idx) => (
                <li
                  key={idx}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <span className="text-gray-700">{getRecipeName(fav.id)}</span>
                  <button
                    onClick={() =>
                      alert(`Tampilkan detail resep ID: ${fav.id}`)
                    }
                    className="text-blue-500 text-sm hover:underline"
                  >
                    Lihat
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">Belum ada resep favorit.</p>
          )}
        </div>

        {/* ===== REVIEW ===== */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
            Review Saya
          </h2>
          {reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.map((rev, idx) => (
                <div key={idx} className="border-b pb-2">
                  <p className="font-medium text-gray-800">
                    {rev.recipeName || getRecipeName(rev.recipeId)}
                  </p>
                  <p className="text-gray-600 text-sm italic mt-1">“{rev.comment}”</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Rating: ⭐ {rev.rating}/5
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Oleh: {rev.username || "Anonim"}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">Belum ada review pengguna.</p>
          )}
        </div>
      </div>
    </div>
  );
}
