const searchInput = document.querySelector(".search");
const countrySelect = document.querySelector(".country");
const results = document.querySelector(".results");

searchInput.addEventListener("input", getUniversities);
countrySelect.addEventListener("change", getUniversities);

function getUniversities() {
  const name = searchInput.value.trim();
  const country = countrySelect.value;

  if (!name) {
    results.innerHTML = "Universitet nomini kiriting...";
    return;
  }

  results.innerHTML = "Loading...";

  axios
    .get("https://universities.hipolabs.com/search", {
      params: {
        name: name,
        country: country || undefined,
      },
    })
    .then((res) => {
      renderUniversities(res.data);
    })
    .catch(() => {
      results.innerHTML = "Qidiruvda xatolik yuz berdi";
    });
}

function renderUniversities(data) {
  results.innerHTML = "";

  if (data.length === 0) {
    results.innerHTML = "Universitet topilmadi";
    return;
  }

  data.forEach((uni) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${uni.name}</h3>
      <p><strong>Davlat:</strong> ${uni.country}</p>
      <p><strong>Alpha code:</strong> ${uni.alpha_two_code}</p>
      <p><strong>Domain:</strong> ${uni.domains.join(", ")}</p>
      <a href="${uni.web_pages[0]}" target="_blank">Rasmiy sayt</a>
    `;

    results.appendChild(card);
  });
}
