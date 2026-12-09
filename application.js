
const applicationForm = document.getElementById("applicationForm");

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");

const progressBar = document.getElementById("progressBar");
const pageLabel = document.getElementById("pageLabel");
const progressPercent = document.getElementById("progressPercent");

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");

const correctionFields = document.getElementById("correctionFields");
const oldName = document.getElementById("oldName");
const correctedName = document.getElementById("correctedName");

const summaryModal = document.getElementById("summaryModal");
const summaryContent = document.getElementById("summaryContent");

const formCard = document.getElementById("formCard");
const successContainer = document.getElementById("successContainer");

const applicationDate = document.getElementById("applicationDate");

let currentPage = 1;

function getLocalDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

const localDate = getLocalDate();

applicationDate.value = localDate;
applicationDate.max = localDate;

// PAGE NAVIGATION
function showPage(pageNumber) {
    currentPage = pageNumber;

    page1.hidden = pageNumber !== 1;
    page2.hidden = pageNumber !== 2;

    progressBar.style.width = pageNumber === 1 ? "50%" : "100%";
    pageLabel.textContent = `PAGE ${pageNumber} OF 2`;
    progressPercent.textContent = pageNumber === 1
        ? "50% Complete"
        : "100% Complete";

    step1.classList.toggle("active", pageNumber === 1);
    step2.classList.toggle("active", pageNumber === 2);

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// VALIDATE VISIBLE PAGE
function validatePage(page) {
    const fields = page.querySelectorAll(
        "input:not([type='checkbox']), select, textarea"
    );

    for (const field of fields) {
        if (field.disabled || field.readOnly) continue;

        if (!field.checkValidity()) {
            field.reportValidity();
            return false;
        }
    }

    const checkboxes = page.querySelectorAll(
        "input[type='checkbox'][required]"
    );

    for (const checkbox of checkboxes) {
        if (!checkbox.checked) {
            checkbox.reportValidity();
            return false;
        }
    }

    return true;
}

// NEXT AND BACK BUTTONS
document.getElementById("nextBtn").addEventListener("click", function() {
    const applicantAge = Number(document.getElementById("age").value);

    if (!validatePage(page1)) return;

    if (applicantAge < 18 || applicantAge > 120) {
        alert("The applicant must be at least 18 years old.");
        document.getElementById("age").focus();
        return;
    }

    showPage(2);
});

document.getElementById("backBtn").addEventListener("click", function() {
    showPage(1);
});

// CORRECTION OF NAME
document.getElementById("applicationType").addEventListener("change", function() {
    const isCorrection = this.value === "Correction of Name";

    correctionFields.hidden = !isCorrection;
    oldName.required = isCorrection;
    correctedName.required = isCorrection;
});

// CONTACT NUMBER VALIDATION
const contact = document.getElementById("contact");

contact.addEventListener("input", function() {
    this.value = this.value.replace(/\D/g, "").slice(0, 11);

    if (this.value.length === 0 || /^09\d{9}$/.test(this.value)) {
        this.setCustomValidity("");
    } else {
        this.setCustomValidity(
            "Enter a valid 11-digit Philippine mobile number beginning with 09."
        );
    }
});

// CHILD AGE CALCULATION
function calculateAge(birthDate) {
    const birth = new Date(birthDate + "T00:00:00");
    const today = new Date();

    let age = today.getFullYear() - birth.getFullYear();

    const monthDifference = today.getMonth() - birth.getMonth();

    if (
        monthDifference < 0 ||
        (monthDifference === 0 && today.getDate() < birth.getDate())
    ) {
        age--;
    }

    return age;
}

const childBirthFields = document.querySelectorAll(".child-birth");

childBirthFields.forEach(function(birthInput) {
    const card = birthInput.closest(".child-card");
    const nameInput = card.querySelector(".child-name");
    const ageInput = card.querySelector(".child-age");

    birthInput.max = localDate;

    function updateChildAge() {
        ageInput.value = "";

        const hasName = nameInput.value.trim() !== "";
        const hasBirthDate = birthInput.value !== "";

        // Blank child entry is allowed
        if (!hasName && !hasBirthDate) {
            nameInput.required = false;
            birthInput.required = false;
            birthInput.setCustomValidity("");
            return;
        }

        // If either field is filled, require both
        nameInput.required = true;
        birthInput.required = true;

        if (!hasBirthDate) return;

        if (birthInput.value > localDate) {
            birthInput.setCustomValidity("Birthdate cannot be in the future.");
            return;
        }

        const age = calculateAge(birthInput.value);

        if (age < 0) {
            birthInput.setCustomValidity("Please enter a valid birthdate.");
        } else if (age >= 18) {
            birthInput.setCustomValidity(
                "Only children below 18 years old can be listed in this section."
            );
        } else {
            birthInput.setCustomValidity("");
            ageInput.value = age + " years old";
        }
    }

    nameInput.addEventListener("input", updateChildAge);
    birthInput.addEventListener("change", updateChildAge);
});

// HTML SAFE TEXT
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        const replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return replacements[character];
    });
}

function getValue(id) {
    const field = document.getElementById(id);
    return field.value.trim() || "Not provided";
}

function addSummaryHeading(title) {
    summaryContent.innerHTML +=
        `<h3 class="summary-heading">${escapeHTML(title)}</h3>`;
}

function addSummaryItem(label, value) {
    summaryContent.innerHTML += `
        <div class="summary-item">
            <strong>${escapeHTML(label)}</strong>
            <span>${escapeHTML(value)}</span>
        </div>
    `;
}

// APPLICATION REVIEW
function displaySummary() {
    summaryContent.innerHTML = "";

    addSummaryHeading("Applicant Information");

    addSummaryItem("First Name", getValue("firstName"));
    addSummaryItem("Middle Name", getValue("middleName"));
    addSummaryItem("Last Name", getValue("lastName"));
    addSummaryItem("Age", getValue("age"));
    addSummaryItem("Sex", getValue("sex"));
    addSummaryItem("Civil Status", getValue("civilStatus"));
    addSummaryItem("PhilHealth ID", getValue("philhealthId"));

    addSummaryHeading("Additional Information");

    addSummaryItem("Residential Address", getValue("address"));
    addSummaryItem("Contact Number", getValue("contact"));
    addSummaryItem("Email Address", getValue("email"));

    addSummaryHeading("Dependent Children");

    let childCount = 0;

    for (let i = 1; i <= 3; i++) {
        const name = getValue(`child${i}Name`);
        const birth = getValue(`child${i}Birth`);
        const age = getValue(`child${i}Age`);

        if (name !== "Not provided" && birth !== "Not provided") {
            childCount++;

            addSummaryItem(`Child ${i} - Full Name`, name);
            addSummaryItem(`Child ${i} - Birthdate`, birth);
            addSummaryItem(`Child ${i} - Age`, age);
        }
    }

    addSummaryItem("Number of Children Listed", childCount);

    addSummaryHeading("Application Details");

    addSummaryItem("Application Type", getValue("applicationType"));

    if (document.getElementById("applicationType").value === "Correction of Name") {
        addSummaryItem("Existing Registered Name", getValue("oldName"));
        addSummaryItem("Corrected Name", getValue("correctedName"));
    }

    addSummaryItem("Reason", getValue("reason"));
    addSummaryItem("Date of Application", getValue("applicationDate"));
    addSummaryItem("Applicant Signature", getValue("signature"));
}

// REVIEW APPLICATION
applicationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!validatePage(page2)) return;

    displaySummary();
    summaryModal.hidden = false;
});

// EDIT APPLICATION
document.getElementById("editBtn").addEventListener("click", function() {
    summaryModal.hidden = true;
    showPage(2);
});

// CONFIRM APPLICATION
document.getElementById("confirmBtn").addEventListener("click", function() {
    summaryModal.hidden = true;
    formCard.hidden = true;
    document.querySelector(".intro").hidden = true;
    successContainer.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
});

// CLEAR FORM
document.getElementById("clearFormBtn").addEventListener("click", function() {
    const confirmClear = confirm(
        "Are you sure you want to clear all application information?"
    );

    if (!confirmClear) return;

    applicationForm.reset();

    oldName.required = false;
    correctedName.required = false;
    correctionFields.hidden = true;

    applicationForm.querySelectorAll("input").forEach(function(input) {
        input.setCustomValidity("");
    });

    document.querySelectorAll(".child-age").forEach(function(input) {
        input.value = "";
    });

    document.querySelectorAll(".child-birth").forEach(function(input) {
        input.max = localDate;
    });

    applicationDate.value = localDate;

    summaryModal.hidden = true;
    showPage(1);
});

// NEW APPLICATION
document.getElementById("newFormBtn").addEventListener("click", function() {
    applicationForm.reset();

    oldName.required = false;
    correctedName.required = false;
    correctionFields.hidden = true;

    applicationForm.querySelectorAll("input").forEach(function(input) {
        input.setCustomValidity("");
    });

    document.querySelectorAll(".child-age").forEach(function(input) {
        input.value = "";
    });

    applicationDate.value = localDate;

    successContainer.hidden = true;
    formCard.hidden = false;
    document.querySelector(".intro").hidden = false;

    showPage(1);
});

// INITIAL PAGE
showPage(1);
