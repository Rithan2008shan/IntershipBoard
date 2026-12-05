// Connect the page elements to the internship data.
const internshipList = document.getElementById("internshipList");
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");
const resetButton = document.getElementById("resetButton");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");
const errorMessage = document.getElementById("errorMessage");
const retryButton = document.getElementById("retryButton");

// Create one accessible card for each internship record.
function createInternshipCard(internship) {
  const card = document.createElement("article");
  card.className = "internship-card";
  card.tabIndex = 0;

  const title = document.createElement("h3");
  title.textContent = internship.title;

  const company = document.createElement("p");
  company.textContent = `Company: ${internship.company}`;

  const location = document.createElement("p");
  location.textContent = `Location: ${internship.location}`;

  const duration = document.createElement("p");
  duration.textContent = `Duration: ${internship.duration}`;

  const stipend = document.createElement("p");
  stipend.textContent = `Stipend: ${internship.stipend}`;

  const domain = document.createElement("span");
  domain.className = "domain-tag";
  domain.textContent = internship.domain;

  card.append(title, company, location, duration, stipend, domain);
  return card;
}

// Render the supplied list and update the result/empty states.
function displayInternships(list) {
  try {
    internshipList.replaceChildren();

    const fragment = document.createDocumentFragment();
    list.forEach((internship) => {
      fragment.appendChild(createInternshipCard(internship));
    });
    internshipList.appendChild(fragment);

    resultCount.textContent = `${list.length} internship${list.length === 1 ? "" : "s"} found`;
    emptyMessage.hidden = list.length !== 0;
    errorMessage.hidden = true;
    internshipList.hidden = list.length === 0;
  } catch (error) {
    console.error("Unable to display internships:", error);
    showError();
  }
}

function showError() {
  internshipList.replaceChildren();
  internshipList.hidden = true;
  emptyMessage.hidden = true;
  resultCount.textContent = "Internship list could not be displayed.";
  errorMessage.hidden = false;
}

// Search by internship title/company and filter by selected domain.
function filterInternships() {
  const searchValue = searchInput.value.trim().toLowerCase();
  const selectedDomain = domainFilter.value;

  const filteredList = internshipData.filter((internship) => {
    const matchesSearch =
      internship.title.toLowerCase().includes(searchValue) ||
      internship.company.toLowerCase().includes(searchValue);

    const matchesDomain =
      selectedDomain === "all" || internship.domain === selectedDomain;

    return matchesSearch && matchesDomain;
  });

  displayInternships(filteredList);
}

// Clear both controls and show the complete internship list.
function resetFilters() {
  searchInput.value = "";
  domainFilter.value = "all";
  filterInternships();
}

// Event connections.
searchInput.addEventListener("input", filterInternships);
domainFilter.addEventListener("change", filterInternships);
resetButton.addEventListener("click", resetFilters);
retryButton.addEventListener("click", filterInternships);

// Initial page render.
if (Array.isArray(internshipData)) {
  displayInternships(internshipData);
} else {
  showError();
}
