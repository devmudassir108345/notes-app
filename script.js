// // ===== Selectors =====
// const formContainer = document.querySelector(".form-container");
// const showFormBtn = document.querySelector(".btn-add");
// const closeFormBtn = document.querySelector(".btn-close");
// const cardStack = document.querySelector(".card-stack-wrapper");
// const callForm = document.querySelector("#callForm");

// // ===== Input Fields =====
// const imageUrlInput = callForm.querySelector('input[type="url"]');
// const fullNameInput = callForm.querySelector('input[placeholder="Enter full name"]');
// const homeTownInput = callForm.querySelector('input[placeholder="Enter home town"]');
// const purposeInput = callForm.querySelector('input[placeholder="e.g., Quick appointment note"]');
// const categoryRadios = callForm.querySelectorAll('input[name="category"]');

// // ===== Buttons =====
// const createNoteBtn = callForm.querySelector(".btn-primary");
// const closeBtn = callForm.querySelector(".btn-close");
// const upBtn = document.querySelector(".btn-next");
// const downBtn = document.querySelector(".btn-pre");

// // ===== Show / Hide Form =====
// const showForm = () => formContainer.classList.remove("form-container-hidden");
// const closeForm = () => formContainer.classList.add("form-container-hidden");

// showFormBtn.addEventListener("click", showForm);
// closeFormBtn.addEventListener("click", closeForm);

// // ===== Save to Local Storage =====
// const saveLocalStorage = (obj) => {
//   const oldTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//   oldTasks.push(obj);
//   localStorage.setItem("tasks", JSON.stringify(oldTasks));
// };

// // ===== Form Submit + Validation =====
// callForm.addEventListener("submit", function (evt) {
//   evt.preventDefault();

//   if (makeValidation()) {
//     alert("🎉 Your form is submitted successfully!");
//     callForm.reset();
//     closeForm();
//   }

//   function makeValidation() {
//     const imageUrl = imageUrlInput.value.trim();
//     const fullName = fullNameInput.value.trim();
//     const homeTown = homeTownInput.value.trim();
//     const purpose = purposeInput.value.trim();
//     const selectedCategory = Array.from(categoryRadios).find((radio) => radio.checked);

//     if (!imageUrl) {
//       alert("⚠️ Please enter the Image URL.");
//       imageUrlInput.focus();
//       return false;
//     }

//     const urlPattern = /^(https?:\/\/)[^\s/$.?#].[^\s]*$/i;
//     if (!urlPattern.test(imageUrl)) {
//       alert("❌ Please enter a valid Image URL starting with http or https.");
//       imageUrlInput.focus();
//       return false;
//     }

//     if (!fullName) {
//       alert("⚠️ Please enter your Full Name.");
//       fullNameInput.focus();
//       return false;
//     }

//     if (homeTown && !/^[a-zA-Z\s]+$/.test(homeTown)) {
//       alert("❌ Home Town should only contain letters.");
//       homeTownInput.focus();
//       return false;
//     }

//     if (purpose && purpose.length < 3) {
//       alert("❌ Purpose should have at least 3 characters.");
//       purposeInput.focus();
//       return false;
//     }

//     if (!selectedCategory) {
//       alert("⚠️ Please select a Category.");
//       return false;
//     }

//     saveLocalStorage({
//       imageUrl,
//       fullName,
//       homeTown,
//       purpose,
//       category: selectedCategory.value,
//     });

//     showCards()
//     return true;
//   }
// });

// // ===== Show Cards =====
// function showCards() {
//   const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];

//   cardStack.innerHTML = ""; // clear before render

//   allTasks.forEach((task, index) => {
//     const card = document.createElement("div");
//     card.classList.add("card");

//     const cardContent = document.createElement("div");
//     cardContent.classList.add("card-content");

//     // Profile Header
//     const profileHeader = document.createElement("div");
//     profileHeader.classList.add("profile-header");

//     const img = document.createElement("img");
//     img.src = task.imageUrl;
//     img.alt = task.fullName;
//     img.classList.add("profile-image");

//     const name = document.createElement("h2");
//     name.classList.add("profile-name");
//     name.textContent = task.fullName;

//     profileHeader.append(img, name);

//     // Profile Info
//     const profileInfo = document.createElement("div");
//     profileInfo.classList.add("profile-info");

//     const createInfoRow = (labelText, valueText) => {
//       const row = document.createElement("div");
//       row.classList.add("info-row");

//       const label = document.createElement("span");
//       label.classList.add("info-label");
//       label.textContent = labelText;

//       const value = document.createElement("span");
//       value.classList.add("info-value");
//       value.textContent = valueText;

//       row.append(label, value);
//       return row;
//     };

//     profileInfo.append(
//       createInfoRow("Home town", task.homeTown),
//       createInfoRow("Purpose", task.purpose)
//     );

//     // Action Buttons
//     const actionButtons = document.createElement("div");
//     actionButtons.classList.add("action-buttons");

//     const btnCall = document.createElement("button");
//     btnCall.classList.add("btn", "btn-call");
//     btnCall.textContent = "☎ Call";

//     const btnMessage = document.createElement("button");
//     btnMessage.classList.add("btn", "btn-message");
//     btnMessage.textContent = "Message";

//     const btnDelete = document.createElement("button");
//     btnDelete.classList.add("btn", "btn-delete");
//     btnDelete.textContent = "🗑 Delete";

//     // === Delete functionality ===
//     btnDelete.addEventListener("click", () => {
//       // Remove from DOM
//       card.remove();

//       // Optional: also remove from allTasks array and update storage
//       allTasks.splice(index, 1);
//       localStorage.setItem("tasks", JSON.stringify(allTasks));
//     });

//     actionButtons.append(btnCall, btnMessage, btnDelete);

//     // Combine all
//     cardContent.append(profileHeader, profileInfo, actionButtons);
//     card.appendChild(cardContent);
//     cardStack.appendChild(card);
//   });


//   updateCards();
// }

// // ===== Card Stack Update Animation =====
// function updateCards() {
//   const cards = document.querySelectorAll(".card-stack-wrapper .card");

//   for (let index = 0; index < 3; index++) {
//     const card = cards[index]; // individual card lo
//     const translateY = index * 20;     // 0, 20, 40...
//     const scale = 1 - index * 0.05;    // 1, 0.97, 0.94...
//     const opacity = 1 - index * 0.05;  // 1, 0.95, 0.9...

//     card.style.zIndex = `${cards.length - index}`;
//     card.style.transform = `translateY(${translateY}px) scale(${scale})`;
//     card.style.opacity = opacity.toString();
//   }
// }



// // ===== Card Navigation Buttons =====
// upBtn.addEventListener("click", () => {
//   const lastChild = cardStack.lastChild;
//   if (lastChild) cardStack.insertBefore(lastChild, cardStack.firstChild);
//   updateCards();
// });

// downBtn.addEventListener("click", () => {
//   const firstChild = cardStack.firstChild;
//   if (firstChild) cardStack.appendChild(firstChild);
//   updateCards();
// });


// // ===== Initialize =====
// showCards();

// ===== Selectors =====
const formContainer = document.querySelector(".form-container");
const showFormBtn = document.querySelector(".btn-add");
const closeFormBtn = document.querySelector(".btn-close");
const cardStack = document.querySelector(".card-stack-wrapper");
const callForm = document.querySelector("#callForm");

// ===== Input Fields =====
const imageUrlInput = callForm.querySelector('input[type="url"]');
const fullNameInput = callForm.querySelector('input[placeholder="Enter full name"]');
const homeTownInput = callForm.querySelector('input[placeholder="Enter home town"]');
const purposeInput = callForm.querySelector('input[placeholder="e.g., Quick appointment note"]');
const categoryRadios = callForm.querySelectorAll('input[name="category"]');

// ===== Buttons =====
const createNoteBtn = callForm.querySelector(".btn-primary");
const closeBtn = callForm.querySelector(".btn-close");
const upBtn = document.querySelector(".btn-next");
const downBtn = document.querySelector(".btn-pre");

// ===== Show / Hide Form =====
const showForm = () => formContainer?.classList.remove("form-container-hidden");
const closeForm = () => formContainer?.classList.add("form-container-hidden");

showFormBtn?.addEventListener("click", showForm);
closeFormBtn?.addEventListener("click", closeForm);

// ===== Save to Local Storage =====
const saveLocalStorage = (obj) => {
  const oldTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  oldTasks.push(obj);
  localStorage.setItem("tasks", JSON.stringify(oldTasks));
};

// ===== Form Submit + Validation =====
callForm?.addEventListener("submit", function (evt) {
  evt.preventDefault();

  if (makeValidation()) {
    alert("🎉 Your form is submitted successfully!");
    callForm.reset();
    closeForm();
  }

  function makeValidation() {
    const imageUrl = imageUrlInput.value.trim();
    const fullName = fullNameInput.value.trim();
    const homeTown = homeTownInput.value.trim();
    const purpose = purposeInput.value.trim();
    const selectedCategory = Array.from(categoryRadios).find((radio) => radio.checked);

    if (!imageUrl) {
      alert("⚠️ Please enter the Image URL.");
      imageUrlInput.focus();
      return false;
    }

    const urlPattern = /^(https?:\/\/)[^\s/$.?#].[^\s]*$/i;
    if (!urlPattern.test(imageUrl)) {
      alert("❌ Please enter a valid Image URL starting with http or https.");
      imageUrlInput.focus();
      return false;
    }

    if (!fullName) {
      alert("⚠️ Please enter your Full Name.");
      fullNameInput.focus();
      return false;
    }

    if (homeTown && !/^[a-zA-Z\s]+$/.test(homeTown)) {
      alert("❌ Home Town should only contain letters.");
      homeTownInput.focus();
      return false;
    }

    if (purpose && purpose.length < 3) {
      alert("❌ Purpose should have at least 3 characters.");
      purposeInput.focus();
      return false;
    }

    if (!selectedCategory) {
      alert("⚠️ Please select a Category.");
      return false;
    }

    saveLocalStorage({
      imageUrl,
      fullName,
      homeTown,
      purpose,
      category: selectedCategory.value,
    });

    showCards();
    return true;
  }
});

// ===== Show Cards =====
function showCards() {
  const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  cardStack.innerHTML = ""; // clear before render

  allTasks.forEach((task, index) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const cardContent = document.createElement("div");
    cardContent.classList.add("card-content");

    // Profile Header
    const profileHeader = document.createElement("div");
    profileHeader.classList.add("profile-header");

    const img = document.createElement("img");
    img.src = task.imageUrl;
    img.alt = task.fullName;
    img.classList.add("profile-image");

    const name = document.createElement("h2");
    name.classList.add("profile-name");
    name.textContent = task.fullName;

    profileHeader.append(img, name);

    // Profile Info
    const profileInfo = document.createElement("div");
    profileInfo.classList.add("profile-info");

    const createInfoRow = (labelText, valueText) => {
      const row = document.createElement("div");
      row.classList.add("info-row");

      const label = document.createElement("span");
      label.classList.add("info-label");
      label.textContent = labelText;

      const value = document.createElement("span");
      value.classList.add("info-value");
      value.textContent = valueText;

      row.append(label, value);
      return row;
    };

    profileInfo.append(
      createInfoRow("Home town", task.homeTown),
      createInfoRow("Purpose", task.purpose)
    );

    // Action Buttons
    const actionButtons = document.createElement("div");
    actionButtons.classList.add("action-buttons");

    const btnCall = document.createElement("button");
    btnCall.classList.add("btn", "btn-call");
    btnCall.textContent = "☎ Call";

    const btnMessage = document.createElement("button");
    btnMessage.classList.add("btn", "btn-message");
    btnMessage.textContent = "Message";

    const btnDelete = document.createElement("button");
    btnDelete.classList.add("btn", "btn-delete");
    btnDelete.textContent = "🗑 Delete";

    // === Delete functionality ===
    btnDelete.addEventListener("click", () => {
      allTasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(allTasks));
      showCards();
    });

    actionButtons.append(btnCall, btnMessage, btnDelete);

    // Combine all
    cardContent.append(profileHeader, profileInfo, actionButtons);
    card.appendChild(cardContent);
    cardStack.prepend(card);
  });

  updateCards();
}

// ===== Card Stack Update Animation =====
function updateCards() {
  const cards = document.querySelectorAll(".card-stack-wrapper .card");
  const total = cards.length;

  cards.forEach((card, index) => {
    if (index < 3) {
      const translateY = index * 20;     // 0, 20, 40...
      const scale = 1 - index * 0.05;    // 1, 0.95, 0.9...
      const opacity = 1 - index * 0.05;  // 1, 0.95, 0.9...

      card.style.zIndex = `${total - index}`;
      card.style.transform = `translateY(${translateY}px) scale(${scale})`;
      card.style.opacity = opacity.toString();
    } else {
      card.style.opacity = "0";
      card.style.transform = "translateY(60px) scale(0.9)";
    }
  });
}

// ===== Card Navigation Buttons =====
upBtn?.addEventListener("click", () => {
  const lastChild = cardStack.lastElementChild;
  if (lastChild) cardStack.insertBefore(lastChild, cardStack.firstElementChild);
  updateCards();
});

downBtn?.addEventListener("click", () => {
  const firstChild = cardStack.firstElementChild;
  if (firstChild) cardStack.appendChild(firstChild);
  updateCards();
});

const latestCard = function () {
  const firstChild = cardStack.firstElementChild;
  if (firstChild) cardStack.appendChild(firstChild);
}
// ===== Initialize =====
showCards();
