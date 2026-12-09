
/* =====================================
   PHILHEALTH CLIENT DATABASE
===================================== */

// Fictional sample records for academic presentation.

const clients = [
    {
        firstName: "Juan",
        middleName: "Santos",
        lastName: "Dela Cruz",
        philhealthId: "12-345678901-2",
        registered: true
    },
    {
        firstName: "Maria",
        middleName: "Reyes",
        lastName: "Garcia",
        philhealthId: "12-987654321-0",
        registered: true
    },
    {
        firstName: "Pedro",
        middleName: "Lopez",
        lastName: "Ramos",
        philhealthId: "12-112233445-6",
        registered: false
    },
    {
        firstName: "Ana",
        middleName: "Cruz",
        lastName: "Santos",
        philhealthId: "12-556677889-1",
        registered: true
    },
    {
        firstName: "Carlos",
        middleName: "Mendoza",
        lastName: "Reyes",
        philhealthId: "12-223344556-7",
        registered: false
    },
    {
        firstName: "Sofia",
        middleName: "Garcia",
        lastName: "Lopez",
        philhealthId: "12-778899001-3",
        registered: true
    },
    {
        firstName: "Leo Jay",
        middleName: "Dupeno",
        lastName: "Cunada",
        philhealthId: "12-456789123-4",
        registered: true
    }
    
{
    firstName: "Stella",
    middleName: "",
    lastName: "Brabo",
    philhealthId: "12-667788990-1",
    registered: true
},
];



/* =====================================
   GET HTML ELEMENTS
===================================== */

const searchForm = document.getElementById("searchForm");

const resultContent = document.getElementById("resultContent");

const firstNameInput = document.getElementById("firstName");
const middleNameInput = document.getElementById("middleName");
const lastNameInput = document.getElementById("lastName");
const philhealthIdInput = document.getElementById("philhealthId");


/* =====================================
   SEARCH CLIENT
===================================== */

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const firstName = firstNameInput.value.trim();
    const middleName = middleNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const philhealthId = philhealthIdInput.value.trim();

    const hasName = firstName || middleName || lastName;
    const hasId = philhealthId !== "";

    if (!hasName && !hasId) {
        showError(
            "Empty Search",
            "Please enter a client name or PhilHealth ID number."
        );
        return;
    }

    if (hasName && hasId) {
        showError(
            "Invalid Search",
            "Please use either client name or PhilHealth ID, not both."
        );
        return;
    }

    let client = null;

    // SEARCH USING PHILHEALTH ID

    if (hasId) {

        client = clients.find(person =>
            person.philhealthId.toLowerCase() ===
            philhealthId.toLowerCase()
        );

    }

    // SEARCH USING COMPLETE CLIENT NAME

    else {

        if (!firstName || !middleName || !lastName) {
            showError(
                "Incomplete Name",
                "Please enter the first name, middle name, and last name."
            );
            return;
        }

        client = clients.find(person =>

            person.firstName.toLowerCase() === firstName.toLowerCase() &&

            person.middleName.toLowerCase() === middleName.toLowerCase() &&

            person.lastName.toLowerCase() === lastName.toLowerCase()

        );

    }

    // DISPLAY SEARCH RESULT

    if (client) {
        displayClient(client);
    } else {
        showNotFound();
    }

});


/* =====================================
   DISPLAY CLIENT INFORMATION
===================================== */

function displayClient(client) {

    const statusClass = client.registered
        ? "registered"
        : "not-registered";

    const statusText = client.registered
        ? "YES - REGISTERED"
        : "NO - NOT REGISTERED";

    // Escape text before inserting it into HTML

    const safe = value => String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

    resultContent.innerHTML = `

        <div class="client-details">

            <div class="detail-box">
                <span>First Name</span>
                <strong>${safe(client.firstName)}</strong>
            </div>

            <div class="detail-box">
                <span>Middle Name</span>
                <strong>${safe(client.middleName)}</strong>
            </div>

            <div class="detail-box">
                <span>Last Name</span>
                <strong>${safe(client.lastName)}</strong>
            </div>

            <div class="detail-box">
                <span>PhilHealth ID Number</span>
                <strong>${safe(client.philhealthId)}</strong>
            </div>

        </div>

        <div class="status-box ${statusClass}">

            <h2>${statusText}</h2>

            <p>Client Registration Status</p>

        </div>

    `;
}


/* =====================================
   NO RECORD FOUND
===================================== */

function showNotFound() {

    resultContent.innerHTML = `

        <div class="not-found">

            <div class="error-icon">!</div>

            <h3>No Client Record Found</h3>

            <p>
                The client information you entered does not
                match any available sample record.
            </p>

            <p>
                Please check the spelling or PhilHealth ID number.
            </p>

        </div>

    `;

}


/* =====================================
   ERROR MESSAGE
===================================== */

function showError(title, message) {

    resultContent.innerHTML = `

        <div class="not-found">

            <div class="error-icon">!</div>

            <h3>${title}</h3>

            <p>${message}</p>

        </div>

    `;

}


/* =====================================
   CLEAR SEARCH AND RESULTS
===================================== */

searchForm.addEventListener("reset", function() {

    resultContent.innerHTML = `

        <div class="empty-state">

            <div class="empty-icon">⌕</div>

            <h3>Awaiting Client Search</h3>

            <p>
                Client information will appear here
                after a successful search.
            </p>

        </div>

    `;

});
