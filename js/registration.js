
// GET REGISTRATIONS

function getRegistrations() {
    return JSON.parse(localStorage.getItem("registrations")) || [];
}

// SAVE REGISTRATIONS

function saveRegistrations(registrations) {
    localStorage.setItem("registrations", JSON.stringify(registrations));
}

// VALIDATE REGISTRATION FORM

function validateForm() {
    let valid = true;

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const department = document.getElementById("department").value;
    const year = document.getElementById("year").value;
    const selectedEvent = document.getElementById("selectedEvent").value;

    const gender = document.querySelector('input[name="gender"]:checked');
    const interests = document.querySelectorAll('input[name="interest"]:checked');

    // CLEAR PREVIOUS ERRORS

    document.querySelectorAll(".error").forEach(function(error) {
        error.textContent = "";
    });

    // NAME VALIDATION

    if (name.length < 3) {
        document.getElementById("nameError").textContent =
            "Name must contain at least 3 characters.";
        valid = false;
    }

    // EMAIL VALIDATION

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent =
            "Enter a valid email address.";
        valid = false;
    }

    // MOBILE VALIDATION

    if (!/^\d{10}$/.test(mobile)) {
        document.getElementById("mobileError").textContent =
            "Enter a valid 10-digit mobile number.";
        valid = false;
    }

    // GENDER VALIDATION

    if (!gender) {
        document.getElementById("genderError").textContent =
            "Please select your gender.";
        valid = false;
    }

    // DEPARTMENT VALIDATION

    if (department === "") {
        document.getElementById("departmentError").textContent =
            "Please select your department.";
        valid = false;
    }

    // YEAR VALIDATION

    if (year === "") {
        document.getElementById("yearError").textContent =
            "Please select your year.";
        valid = false;
    }

    // EVENT VALIDATION

    if (selectedEvent === "") {
        document.getElementById("eventError").textContent =
            "Please select an event.";
        valid = false;
    }

    // INTEREST VALIDATION

    if (interests.length === 0) {
        document.getElementById("interestError").textContent =
            "Please select at least one interest.";
        valid = false;
    }

    return valid;
}

// GENERATE UNIQUE REGISTRATION ID

function generateRegistrationId() {
    return "EVT" + Date.now().toString().slice(-8);
}

// SUBMIT REGISTRATION FORM

function submitRegistration(event) {
    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const department = document.getElementById("department").value;
    const year = document.getElementById("year").value;
    const selectedEvent = document.getElementById("selectedEvent").value;
    const comments = document.getElementById("comments").value.trim();

    const gender = document.querySelector('input[name="gender"]:checked').value;

    const interests = Array.from(
        document.querySelectorAll('input[name="interest"]:checked')
    ).map(function(item) {
        return item.value;
    });

    const eventDetails = events.find(function(item) {
        return item.id === Number(selectedEvent);
    });

    const registration = {
        id: generateRegistrationId(),
        name: name,
        email: email,
        mobile: mobile,
        gender: gender,
        department: department,
        year: year,
        event: eventDetails.name,
        eventId: eventDetails.id,
        interests: interests,
        comments: comments,
        date: new Date().toISOString().split("T")[0],
        status: "Active"
    };

    const registrations = getRegistrations();

    registrations.push(registration);

    saveRegistrations(registrations);

    // DISPLAY SUCCESS MESSAGE

    const successMessage = document.getElementById("successMessage");

    successMessage.style.display = "block";

    successMessage.innerHTML = `
        <h3>Registration Successful!</h3>
        <p><strong>Registration ID:</strong> ${registration.id}</p>
        <p><strong>Name:</strong> ${registration.name}</p>
        <p><strong>Event:</strong> ${registration.event}</p>
    `;

    // CLEAR FORM

    document.getElementById("registrationForm").reset();

    if (typeof updateDashboard === "function") {
        updateDashboard();
    }
}

// DISPLAY REGISTRATIONS IN TABLE

function displayRegistrations() {
    const table = document.getElementById("registrationTable");
    const emptyMessage = document.getElementById("emptyMessage");

    if (!table) return;

    const registrations = getRegistrations();

    table.innerHTML = "";

    if (registrations.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    registrations.forEach(function(registration) {
        table.innerHTML += `
            <tr>
                <td>${registration.id}</td>
                <td>${registration.name}</td>
                <td>${registration.email}</td>
                <td>${registration.event}</td>
                <td>${formatDate(registration.date)}</td>
                <td class="${registration.status === "Active" ? "status-active" : "status-cancelled"}">
                    ${registration.status}
                </td>
                <td>
                    <button class="btn btn-secondary"
                        onclick="viewRegistration('${registration.id}')">
                        View
                    </button>

                    ${registration.status === "Active" ? `
                        <button class="btn btn-danger"
                            onclick="cancelRegistration('${registration.id}')">
                            Cancel
                        </button>
                    ` : ""}
                </td>
            </tr>
        `;
    });
}

// VIEW REGISTRATION DETAILS

function viewRegistration(id) {
    const registrations = getRegistrations();

    const registration = registrations.find(function(item) {
        return item.id === id;
    });

    if (!registration) return;

    const details = document.getElementById("registrationDetails");

    details.style.display = "block";

    details.innerHTML = `
        <h3>Registration Details</h3>
        <p><strong>Registration ID:</strong> ${registration.id}</p>
        <p><strong>Name:</strong> ${registration.name}</p>
        <p><strong>Email:</strong> ${registration.email}</p>
        <p><strong>Mobile:</strong> ${registration.mobile}</p>
        <p><strong>Gender:</strong> ${registration.gender}</p>
        <p><strong>Department:</strong> ${registration.department}</p>
        <p><strong>Year:</strong> ${registration.year}</p>
        <p><strong>Event:</strong> ${registration.event}</p>
        <p><strong>Interests:</strong> ${registration.interests.join(", ")}</p>
        <p><strong>Comments:</strong> ${registration.comments || "None"}</p>
        <p><strong>Status:</strong> ${registration.status}</p>
    `;
}

// CANCEL REGISTRATION

function cancelRegistration(id) {
    const confirmCancel = confirm(
        "Are you sure you want to cancel this registration?"
    );

    if (!confirmCancel) return;

    const registrations = getRegistrations();

    const registration = registrations.find(function(item) {
        return item.id === id;
    });

    if (registration) {
        registration.status = "Cancelled";

        saveRegistrations(registrations);

        displayRegistrations();

        const details = document.getElementById("registrationDetails");

        if (details) {
            details.style.display = "none";
        }

        if (typeof updateDashboard === "function") {
            updateDashboard();
        }
    }
}

// RUN WHEN PAGE LOADS

document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("registrationForm");

    if (form) {
        form.addEventListener("submit", submitRegistration);
    }

    displayRegistrations();
});
