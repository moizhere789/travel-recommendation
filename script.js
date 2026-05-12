const data = [
  {
    name: "Maldives Beach",
    type: "beach",
    country: "Maldives",
    description: "Crystal-clear lagoons and overwater bungalows in the heart of the Indian Ocean.",
    images: [
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=400"
    ]
  },
  {
    name: "Bali Beach",
    type: "beach",
    country: "Indonesia",
    description: "Tropical paradise with volcanic landscapes, surf waves, and vibrant culture.",
    images: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400",
      "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=400"
    ]
  },
  {
    name: "Golden Temple",
    type: "temple",
    country: "India",
    description: "The holiest Gurdwara of Sikhism, shimmering in gold beside a sacred lake in Amritsar.",
    images: [
      "https://images.unsplash.com/photo-1558431382-27e303142255?w=400",
      "https://images.unsplash.com/photo-1609766418204-94aae0ecfdfc?w=400"
    ]
  },
  {
    name: "Angkor Wat",
    type: "temple",
    country: "Cambodia",
    description: "The world's largest religious monument, a breathtaking symbol of Khmer civilization.",
    images: [
      "https://images.unsplash.com/photo-1528181304800-259b08848526?w=400",
      "https://images.unsplash.com/photo-1600264849836-0bd4b65e2ed3?w=400"
    ]
  },
  {
    name: "Japan",
    type: "country",
    country: "Japan",
    description: "A unique blend of ultramodern cities, ancient temples, and stunning natural scenery.",
    images: [
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400",
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400"
    ]
  },
  {
    name: "France",
    type: "country",
    country: "France",
    description: "Romance, art, cuisine, and iconic landmarks like the Eiffel Tower await you in France.",
    images: [
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400",
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400"
    ]
  }
];

function searchPlaces() {
  const input = document.getElementById("searchBox").value.toLowerCase().trim();
  const results = document.getElementById("results");
  results.innerHTML = "";

  if (!input) {
    results.innerHTML = "<p style='padding:20px;color:#666;'>Please enter a search term.</p>";
    return;
  }

  const filtered = data.filter(item =>
    item.type.includes(input) ||
    item.name.toLowerCase().includes(input) ||
    item.country.toLowerCase().includes(input)
  );

  if (filtered.length === 0) {
    results.innerHTML = "<p style='padding:20px;color:#666;'>No results found. Try: beach, temple, Japan, or France.</p>";
    return;
  }

  filtered.forEach(item => {
    results.innerHTML += `
      <div class="card">
        <div class="card-images">
          <img src="${item.images[0]}" alt="${item.name} photo 1" onerror="this.src='https://via.placeholder.com/400x200?text=Image+Not+Found'">
          <img src="${item.images[1]}" alt="${item.name} photo 2" onerror="this.src='https://via.placeholder.com/400x200?text=Image+Not+Found'">
        </div>
        <div class="card-body">
          <span class="badge">${item.type}</span>
          <h3>${item.name}</h3>
          <p class="card-country">📍 ${item.country}</p>
          <p>${item.description}</p>
        </div>
      </div>
    `;
  });
}

function clearResults() {
  document.getElementById("searchBox").value = "";
  document.getElementById("results").innerHTML = "";
}

// Allow Enter key to trigger search
document.addEventListener("DOMContentLoaded", function() {
  const searchBox = document.getElementById("searchBox");
  if (searchBox) {
    searchBox.addEventListener("keypress", function(e) {
      if (e.key === "Enter") searchPlaces();
    });
  }
});