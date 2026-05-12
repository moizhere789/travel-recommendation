const data = [
  { name: "Maldives Beach", type: "beach", country: "Maldives" },
  { name: "Bali Beach", type: "beach", country: "Indonesia" },
  { name: "Golden Temple", type: "temple", country: "India" },
  { name: "Tokyo", type: "country", country: "Japan" },
  { name: "Paris", type: "country", country: "France" }
];

function searchPlaces() {
  const input = document.getElementById("searchBox").value.toLowerCase();
  const results = document.getElementById("results");

  results.innerHTML = "";

  const filtered = data.filter(item =>
    item.type.includes(input) || item.name.toLowerCase().includes(input)
  );

  if (filtered.length === 0) {
    results.innerHTML = "<p>No results found</p>";
    return;
  }

  filtered.forEach(item => {
    results.innerHTML += `
      <div class="card">
        <h3>${item.name}</h3>
        <p>Type: ${item.type}</p>
        <p>Country: ${item.country}</p>
      </div>
    `;
  });
}
