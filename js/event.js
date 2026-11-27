
// EVENT DETAILS

const events = [
    {
        id: 1,
        name: "Web Development Workshop",
        category: "Technical Workshop",
        date: "2026-12-10",
        venue: "Computer Lab",
        fee: 100
    },
    {
        id: 2,
        name: "AI and Machine Learning Seminar",
        category: "Seminar",
        date: "2026-12-15",
        venue: "Main Auditorium",
        fee: 50
    },
    {
        id: 3,
        name: "CodeFest 2026",
        category: "Coding Competition",
        date: "2026-12-20",
        venue: "Innovation Centre",
        fee: 150
    },
    {
        id: 4,
        name: "Cultural Fest",
        category: "Cultural Event",
        date: "2026-12-25",
        venue: "College Ground",
        fee: 0
    },
    {
        id: 5,
        name: "Career Guidance Session",
        category: "Career Development",
        date: "2026-12-28",
        venue: "Seminar Hall",
        fee: 0
    },
    {
        id: 6,
        name: "Python Programming Workshop",
        category: "Technical Workshop",
        date: "2027-01-05",
        venue: "Computer Lab 2",
        fee: 100
    }
];

// GET REGISTRATIONS FROM LOCAL STORAGE

function getRegistrations() {
    return JSON.parse(localStorage.getItem("registrations")) || [];
}

// FORMAT DATE

function formatDate(date) {
    return new Date(date).toLocaleDateString("en-IN");
}

// DISPLAY EVENTS

function displayEvents(eventArray) {
    const eventList = document.getElementById("eventList");
    const noEvents = document.getElementById("noEvents");

    if (!eventList) return;

    eventList.innerHTML = "";

    if (eventArray.length === 0) {
        if (noEvents) noEvents.style.display = "block";
        return;
    }

    if (noEvents) noEvents.style.display = "none";

    eventArray.forEach(function(event) {
        eventList.innerHTML += `
            <div class="event-card">
                <div class="event-image">🎓</div>

                <div class="event-content">
                    <h3>${event.name}</h3>
                    <span class="category">${event.category}</span>

                    <p><strong>Date:</strong> ${formatDate(event.date)}</p>
                    <p><strong>Venue:</strong> ${event.venue}</p>
                    <p><strong>Fee:</strong> ${event.fee === 0 ? "Free" : "₹" + event.fee}</p>

                    <div class="event-actions">
                        <button class="btn" onclick="viewEvent(${event.id})">
                            View Details
                        </button>

                        <button class="btn btn-secondary"
                            onclick="goToRegister(${event.id})">
                            Register
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// SEARCH AND FILTER EVENTS

function filterEvents() {
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");

    if (!searchInput || !categoryFilter) return;

    const searchValue = searchInput.value.toLowerCase();
    const categoryValue = categoryFilter.value;

    const filteredEvents = events.filter(function(event) {
        const matchesName = event.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "" || event.category === categoryValue;

        return matchesName && matchesCategory;
    });

    displayEvents(filteredEvents);
}

// VIEW EVENT DETAILS

function viewEvent(id) {
    const event = events.find(function(item) {
        return item.id === id;
    });

    if (event) {
        alert(
            "Event: " + event.name +
            "\nCategory: " + event.category +
            "\nDate: " + formatDate(event.date) +
            "\nVenue: " + event.venue +
            "\nFee: " + (event.fee === 0 ? "Free" : "₹" + event.fee)
        );
    }
}

// GO TO REGISTRATION PAGE

function goToRegister(id) {
    window.location.href = "events.html?event=" + id;
}

// FILL EVENT DROPDOWN

function populateEventDropdown() {
    const selectedEvent = document.getElementById("selectedEvent");

    if (!selectedEvent) return;

    selectedEvent.innerHTML = '<option value="">Select Event</option>';

    events.forEach(function(event) {
        selectedEvent.innerHTML += `
            <option value="${event.id}">${event.name}</option>
        `;
    });

    const eventId = new URLSearchParams(window.location.search).get("event");

    if (eventId) {
        selectedEvent.value = eventId;
    }
}

// DISPLAY EVENTS ON HOME PAGE

function displayHomeEvents() {
    const homeEventList = document.getElementById("homeEventList");

    if (!homeEventList) return;

    homeEventList.innerHTML = "";

    events.slice(0, 3).forEach(function(event) {
        homeEventList.innerHTML += `
            <div class="event-card">
                <div class="event-image">🎓</div>

                <div class="event-content">
                    <h3>${event.name}</h3>
                    <span class="category">${event.category}</span>

                    <p><strong>Date:</strong> ${formatDate(event.date)}</p>
                    <p><strong>Venue:</strong> ${event.venue}</p>

                    <button class="btn"
                        onclick="goToRegister(${event.id})">
                        Register
                    </button>
                </div>
            </div>
        `;
    });
}

// RUN FUNCTIONS WHEN PAGE LOADS

document.addEventListener("DOMContentLoaded", function() {
    displayEvents(events);
    displayHomeEvents();
    populateEventDropdown();
});
