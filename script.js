const businesses = [
    { name: "Tech Solutions", category: "IT", location: "Bangalore", contact: "9876543210" },
    { name: "Food Hub", category: "Restaurant", location: "Mysore", contact: "9123456780" },
    { name: "Smart Store", category: "Retail", location: "Tumkur", contact: "9988776655" }
];

const list = document.getElementById("businessList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function displayBusinesses(data) {
    list.innerHTML = "";
    data.forEach(biz => {
        list.innerHTML += `
            <div class="card">
                <h3>${biz.name}</h3>
                <p><strong>Category:</strong> ${biz.category}</p>
                <p><strong>Location:</strong> ${biz.location}</p>
                <p><strong>Contact:</strong> ${biz.contact}</p>
            </div>
        `;
    });
}

function filterBusinesses() {
    let searchText = searchInput.value.toLowerCase();
    let category = categoryFilter.value;

    let filtered = businesses.filter(biz =>
        biz.name.toLowerCase().includes(searchText) &&
        (category === "all" || biz.category === category)
    );

    displayBusinesses(filtered);
}

searchInput.addEventListener("input", filterBusinesses);
categoryFilter.addEventListener("change", filterBusinesses);

displayBusinesses(businesses);
