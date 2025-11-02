// src/pages/MakananPage.jsx
import { useState } from "react";
import { useRecipes } from "../hooks/useRecipes";
import RecipeGrid from "../components/makanan/RecipeGrid";
import AdvancedFilter from "../components/common/AdvancedFilter";

export default function MakananPage({ onRecipeClick }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    difficulty: "",
    sortBy: "created_at",
    order: "desc",
    prepTimeMax: "",
  });
  const [page, setPage] = useState(1);
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(5);

  // Fetch recipes
  const { recipes, loading, error, pagination, refetch } = useRecipes({
    category: "makanan",
    search: searchQuery || undefined,
    difficulty: filters.difficulty || undefined,
    page,
    limit: 12,
    sort_by: filters.sortBy,
    order: filters.order,
    prep_time_max: filters.prepTimeMax || undefined,
  });

  // Simpan data resep ke localStorage supaya ProfilePage bisa akses
  if (recipes && recipes.length > 0) {
    localStorage.setItem("makananRecipes", JSON.stringify(recipes));
  }

  const addToFavorite = (id) => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!favorites.find((f) => f.id === id)) {
      favorites.push({ id });
      localStorage.setItem("favorites", JSON.stringify(favorites));
      alert("✅ Resep ditambahkan ke favorit!");
    } else {
      alert("⚠️ Resep ini sudah ada di favorit.");
    }
  };

  const addReview = (recipeId) => {
    if (!reviewText.trim()) return alert("Isi ulasan terlebih dahulu!");
    const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    reviews.push({ recipeId, text: reviewText, rating });
    localStorage.setItem("reviews", JSON.stringify(reviews));
    setReviewText("");
    alert("📝 Ulasan berhasil disimpan!");
  };

  return (
    <div className="p-4 md:p-8 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
          Resep Makanan
        </h1>

        <AdvancedFilter
          filters={filters}
          setFilters={setFilters}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearch={() => refetch()}
        />

        {error && <p className="text-red-500 mt-4">{error}</p>}

        <RecipeGrid
          recipes={recipes}
          loading={loading}
          onRecipeClick={onRecipeClick}
          onAddFavorite={addToFavorite}
        />

        <div className="mt-8 bg-white shadow rounded-lg p-4">
          <h2 className="text-lg font-semibold mb-2 text-gray-700">
            Tambah Ulasan
          </h2>
          <textarea
            className="w-full border rounded-lg p-2 text-sm"
            placeholder="Tulis ulasan kamu..."
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
          ></textarea>
          <div className="flex justify-between items-center mt-2">
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="border rounded-lg p-1 text-sm"
            >
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  ⭐ {num}
                </option>
              ))}
            </select>
            <button
              onClick={() => addReview(recipes?.[0]?.id || 0)}
              className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition"
            >
              Kirim Ulasan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
