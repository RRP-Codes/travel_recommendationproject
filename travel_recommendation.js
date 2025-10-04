
fetch("travel_recommendation_api.json")
  .then(response => {
    if (!response.ok) {
      throw new Error("Network response was not ok " + response.statusText);
    }
    return response.json(); // parse JSON
  })
  .then(data => {
    
    // Check if data is accessible

    console.log("All Data:", data);

    // Log specific sections
    console.log("Countries:", data.countries);
    console.log("Temples:", data.temples);
    console.log("Beaches:", data.beaches);

    // log the first country and its first city

    console.log("First Country:", data.countries[0].name);
    console.log("First City in that country:", data.countries[0].cities[0].name);
  })
  .catch(error => {
    console.error("There was a problem fetching the JSON:", error);
  });

// Attach event listeners after DOM is loaded

document.addEventListener("DOMContentLoaded", () => {
  const searchBtn = document.getElementById("searchbtn");
  const clearBtn = document.getElementById("clearbtn");
  const searchInput = document.getElementById("searchinput");
  const cardsContainer = document.getElementById("cards-container");

  // Handle Search Button

  searchBtn.addEventListener("click", () => {
    const keyword = searchInput.value.trim().toLowerCase(); // normalize input

    if (!keyword) {
      alert("Please enter a search term.");
      return;
    }

    // Fetch JSON data

    fetch("travel_recommendation_api.json")
      .then(res => {
        if (!res.ok) throw new Error("Could not load JSON");
        return res.json();
      })
      .then(data => {
        let results = [];

        // Search for beaches

        if (keyword.includes("beach") || keyword.includes("beaches")) {
          results = results.concat(data.beaches);
        }

        // Search for temples

        if (keyword.includes("temple") || keyword.includes("temples")) {
          results = results.concat(data.temples);
        }

        // Search for countries (match by country name)

        data.countries.forEach(country => {
          if (country.name.toLowerCase().includes(keyword)) {
            results = results.concat(country.cities); // show its cities
          }
        });

        // Display results

        displayResults(results);
      })
      .catch(err => console.error("Error fetching data:", err));
  });

  // Handle Clear Button

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    cardsContainer.innerHTML = "";
  });

  // Function to display cards

  function displayResults(results) {
    cardsContainer.innerHTML = ""; // clear previous

    if (results.length === 0) {
      cardsContainer.innerHTML = "<p>No results found.</p>";
      return;
    }

    results.forEach(item => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${item.imageUrl}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
      `;

      cardsContainer.appendChild(card);
    });
  }
});
