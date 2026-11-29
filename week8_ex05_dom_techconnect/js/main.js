document.addEventListener("DOMContentLoaded", () => {
  const DEFAULT_AVATAR = "https://placehold.co/100x100/0d6efd/ffffff";

  let developers = [];
  let searchQuery = "";
  let isTableView = false;

  const searchInput = document.getElementById("searchInput");
  const viewToggleBtn = document.getElementById("viewToggleBtn");
  const developerCountEl = document.getElementById("developerCount");
  const emptyStateEl = document.getElementById("emptyState");
  const cardViewContainer = document.getElementById("cardViewContainer");
  const tableViewContainer = document.getElementById("tableViewContainer");
  const developerTableBody = document.getElementById("developerTableBody");

  const addDeveloperForm = document.getElementById("addDeveloperForm");
  const formSuccessMessage = document.getElementById("formSuccessMessage");

  const nameInput = document.getElementById("devName");
  const roleInput = document.getElementById("devRole");
  const skillsInput = document.getElementById("devSkills");
  const locationInput = document.getElementById("devLocation");
  const availableInput = document.getElementById("devAvailable");

  const nameError = document.getElementById("devNameError");
  const roleError = document.getElementById("devRoleError");
  const skillsError = document.getElementById("devSkillsError");
  const locationError = document.getElementById("devLocationError");

  async function loadDevelopers() {
    try {
      const response = await fetch("developers.json");
      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }
      developers = await response.json();
    } catch (err) {
      console.error("Failed to load developers.json:", err);
      developers = [];
    }
    renderDirectory();
  }

  function getFilteredDevelopers() {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return developers;

    return developers.filter((dev) => {
      const nameMatch = dev.name.toLowerCase().includes(query);
      const roleMatch = dev.role.toLowerCase().includes(query);
      const locationMatch = (dev.location || "").toLowerCase().includes(query);
      const skillsMatch = dev.skills.some((skill) =>
        skill.toLowerCase().includes(query),
      );
      return nameMatch || roleMatch || locationMatch || skillsMatch;
    });
  }

  function createAvatar(dev, size = 48) {
    const img = document.createElement("img");
    img.src = dev.avatar || DEFAULT_AVATAR;
    img.alt = `${dev.name} avatar`;
    img.width = size;
    img.height = size;
    img.className = "rounded-circle object-fit-cover flex-shrink-0 border";
    return img;
  }

  function createHireBadge(isAvailable) {
    const badge = document.createElement("span");
    badge.className = "hire-badge";
    if (isAvailable) {
      badge.classList.add("is-available");
    }
    badge.textContent = "Available for Hire";
    return badge;
  }

  function createToggleHireButton(dev) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-sm btn-outline-success";
    btn.textContent = dev.availableForHire
      ? "Set Unavailable"
      : "Set Available";

    btn.addEventListener("click", () => {
      dev.availableForHire = !dev.availableForHire;
      renderDirectory();
    });

    return btn;
  }

  function renderCardView(list) {
    cardViewContainer.innerHTML = "";

    list.forEach((dev) => {
      const col = document.createElement("div");
      col.className = "col-12 col-md-6 col-lg-4";

      const card = document.createElement("article");
      card.className = "card tc-dev-card h-100";

      const cardBody = document.createElement("div");
      cardBody.className = "card-body d-flex flex-column";

      const headerRow = document.createElement("div");
      headerRow.className =
        "d-flex justify-content-between align-items-start gap-2 mb-2";

      const identityWrap = document.createElement("div");
      identityWrap.className = "d-flex align-items-center gap-3";

      const textInfo = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "h6 card-title mb-0";
      title.textContent = dev.name;

      const role = document.createElement("p");
      role.className = "text-primary small fw-semibold mb-0";
      role.textContent = dev.role;

      textInfo.appendChild(title);
      textInfo.appendChild(role);

      identityWrap.appendChild(createAvatar(dev, 48));
      identityWrap.appendChild(textInfo);

      headerRow.appendChild(identityWrap);
      headerRow.appendChild(createHireBadge(dev.availableForHire));

      const location = document.createElement("p");
      location.className = "text-muted small mb-3";
      location.textContent = dev.location;

      const skillsWrap = document.createElement("div");
      skillsWrap.className = "d-flex flex-wrap gap-1 mb-3";
      dev.skills.forEach((skill) => {
        const tag = document.createElement("span");
        tag.className = "tc-skill-tag";
        tag.textContent = skill;
        skillsWrap.appendChild(tag);
      });

      const actionWrap = document.createElement("div");
      actionWrap.className =
        "mt-auto pt-2 border-top d-flex justify-content-end";
      actionWrap.appendChild(createToggleHireButton(dev));

      cardBody.appendChild(headerRow);
      cardBody.appendChild(location);
      cardBody.appendChild(skillsWrap);
      cardBody.appendChild(actionWrap);
      card.appendChild(cardBody);
      col.appendChild(card);
      cardViewContainer.appendChild(col);
    });
  }

  function renderTableView(list) {
    developerTableBody.innerHTML = "";

    list.forEach((dev) => {
      const tr = document.createElement("tr");

      const tdName = document.createElement("td");
      const nameCellWrap = document.createElement("div");
      nameCellWrap.className = "d-flex align-items-center gap-2";
      const nameSpan = document.createElement("span");
      nameSpan.className = "fw-semibold";
      nameSpan.textContent = dev.name;
      nameCellWrap.appendChild(createAvatar(dev, 36));
      nameCellWrap.appendChild(nameSpan);
      tdName.appendChild(nameCellWrap);

      const tdRole = document.createElement("td");
      tdRole.textContent = dev.role;

      const tdSkills = document.createElement("td");
      const skillsDiv = document.createElement("div");
      skillsDiv.className = "d-flex flex-wrap gap-1";
      dev.skills.forEach((skill) => {
        const tag = document.createElement("span");
        tag.className = "tc-skill-tag";
        tag.textContent = skill;
        skillsDiv.appendChild(tag);
      });
      tdSkills.appendChild(skillsDiv);

      const tdLocation = document.createElement("td");
      tdLocation.textContent = dev.location;

      const tdStatus = document.createElement("td");
      tdStatus.appendChild(createHireBadge(dev.availableForHire));

      const tdAction = document.createElement("td");
      tdAction.appendChild(createToggleHireButton(dev));

      tr.appendChild(tdName);
      tr.appendChild(tdRole);
      tr.appendChild(tdSkills);
      tr.appendChild(tdLocation);
      tr.appendChild(tdStatus);
      tr.appendChild(tdAction);

      developerTableBody.appendChild(tr);
    });
  }

  function renderDirectory() {
    const filtered = getFilteredDevelopers();
    developerCountEl.textContent = String(filtered.length);

    if (filtered.length === 0) {
      emptyStateEl.classList.remove("d-none");
      cardViewContainer.innerHTML = "";
      developerTableBody.innerHTML = "";
      return;
    }

    emptyStateEl.classList.add("d-none");

    if (isTableView) {
      cardViewContainer.classList.add("d-none");
      tableViewContainer.classList.remove("d-none");
      renderTableView(filtered);
    } else {
      tableViewContainer.classList.add("d-none");
      cardViewContainer.classList.remove("d-none");
      renderCardView(filtered);
    }
  }

  function resetFormErrors() {
    [nameError, roleError, skillsError, locationError].forEach((el) => {
      el.textContent = "";
    });
    [nameInput, roleInput, skillsInput, locationInput].forEach((input) => {
      input.classList.remove("is-invalid");
    });
  }

  function showFieldError(inputEl, errorEl, message) {
    inputEl.classList.add("is-invalid");
    errorEl.textContent = message;
  }

  function validateForm() {
    resetFormErrors();
    let valid = true;

    const nameVal = nameInput.value.trim();
    const roleVal = roleInput.value.trim();
    const skillsVal = skillsInput.value.trim();
    const locationVal = locationInput.value.trim();

    if (nameVal.length < 2) {
      showFieldError(
        nameInput,
        nameError,
        "Please enter a valid developer name.",
      );
      valid = false;
    }

    if (roleVal.length < 2) {
      showFieldError(roleInput, roleError, "Please enter a developer role.");
      valid = false;
    }

    const parsedSkills = skillsVal
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (parsedSkills.length === 0) {
      showFieldError(
        skillsInput,
        skillsError,
        "Please enter at least one skill separated by commas.",
      );
      valid = false;
    }

    if (locationVal.length < 2) {
      showFieldError(locationInput, locationError, "Please enter a location.");
      valid = false;
    }

    return {
      valid,
      data: {
        id: Date.now(),
        name: nameVal,
        role: roleVal,
        skills: parsedSkills,
        avatar: DEFAULT_AVATAR,
        availableForHire: availableInput.checked,
        location: locationVal,
      },
    };
  }

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderDirectory();
  });

  viewToggleBtn.addEventListener("click", () => {
    isTableView = !isTableView;
    viewToggleBtn.textContent = isTableView
      ? "Switch to Card View"
      : "Switch to Table View";
    renderDirectory();
  });

  addDeveloperForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formSuccessMessage.classList.add("d-none");

    const { valid, data } = validateForm();
    if (!valid) return;

    developers.unshift(data);
    renderDirectory();

    addDeveloperForm.reset();
    resetFormErrors();
    formSuccessMessage.textContent = `${data.name} has been added to the directory.`;
    formSuccessMessage.classList.remove("d-none");
  });

  loadDevelopers();
});
