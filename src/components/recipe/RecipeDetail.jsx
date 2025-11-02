// src/components/recipe/RecipeDetail.jsx
import React, { useEffect, useState } from "react";

export default function RecipeDetail({ recipeId, category, onBack, onEdit }) {
  const [recipe, setRecipe] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    const allMakanan = JSON.parse(localStorage.getItem("makananRecipes")) || [];
    const allMinuman = JSON.parse(localStorage.getItem("minumanRecipes")) || [];
    const found =
      allMakanan.find((r) => String(r.id) === String(recipeId)) ||
      allMinuman.find((r) => String(r.id) === String(recipeId));
    setRecipe(found || null);

    const storedAllReviews = JSON.parse(localStorage.getItem("reviews")) || {};
    setReviews(storedAllReviews[recipeId] || []);
  }, [recipeId]);

  if (!recipe) {
    return (
      <div className="p-6">
        <p>Resep tidak ditemukan.</p>
        <button
          onClick={onBack}
          className="text-blue-500 hover:underline mt-4"
        >
          Kembali
        </button>
      </div>
    );
  }

  const handleSubmitReview = (e) => {
    e.preventDefault();
    const username =
      JSON.parse(localStorage.getItem("userProfile"))?.username || "Pengguna";

    const newReview = {
      id: Date.now(),
      username,
      recipeId,
      category,
      recipeName: recipe.name,
      rating,
      comment: comment.trim(),
      created_at: new Date().toISOString(),
    };

    // Simpan ke localStorage untuk resep ini
    const allReviews = JSON.parse(localStorage.getItem("reviews")) || {};
    const recipeReviews = allReviews[recipeId] || [];
    const updatedRecipeReviews = [newReview, ...recipeReviews];
    allReviews[recipeId] = updatedRecipeReviews;
    localStorage.setItem("reviews", JSON.stringify(allReviews));

    // Simpan juga ke daftar review user (Profile)
    const userReviews = JSON.parse(localStorage.getItem("userReviews")) || [];
    localStorage.setItem(
      "userReviews",
      JSON.stringify([newReview, ...userReviews])
    );

    setReviews(updatedRecipeReviews);
    setComment("");
    setRating(5);
    setShowReviewForm(false);
  };

  return (
    <div className="p-6 md:p-10">
      <button
        onClick={onBack}
        className="text-blue-500 hover:underline mb-4"
      >
        ← Kembali
      </button>

      <div className="bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">{recipe.name}</h1>
        <img
          src={recipe.image}
          alt={recipe.name}
          className="rounded-xl w-full h-64 object-cover mb-6"
        />
        <p className="text-gray-700 mb-6">{recipe.description}</p>

        {/* tombol edit */}
        <button
          onClick={() => onEdit(recipeId)}
          className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600"
        >
          Edit Resep
        </button>

        {/* review section */}
        <div className="mt-10">
          <h2 className="text-2xl font-semibold mb-4">Ulasan Pengguna</h2>

          {reviews.length > 0 ? (
            reviews.map((r, idx) => (
              <div key={idx} className="border-b border-gray-200 py-3">
                <p className="font-medium">{r.username}</p>
                <p className="text-yellow-500 text-sm">
                  ⭐ {r.rating} / 5
                </p>
                <p className="text-gray-700">{r.comment}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 italic">Belum ada ulasan.</p>
          )}

          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="mt-6 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            {showReviewForm ? "Batal" : "Tulis Ulasan"}
          </button>

          {showReviewForm && (
            <form
              onSubmit={handleSubmitReview}
              className="mt-4 bg-gray-50 p-4 rounded-xl"
            >
              <label className="block mb-2 font-medium text-gray-700">
                Rating:
              </label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="border p-2 rounded mb-4"
              >
                {[5, 4, 3, 2, 1].map((val) => (
                  <option key={val} value={val}>
                    {val} ⭐
                  </option>
                ))}
              </select>

              <label className="block mb-2 font-medium text-gray-700">
                Komentar:
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full border rounded p-2"
                rows="3"
                required
              />

              <button
                type="submit"
                className="mt-4 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
              >
                Kirim Ulasan
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
