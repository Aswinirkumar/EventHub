
const events = [
    {
        id: 1,
        name: "Web Development Workshop",
        category: "Technical Workshop",
        date: "2026-12-10",
        venue: "Computer Lab",
        description: "Learn HTML, CSS and JavaScript through practical web development sessions.",
        fee: 100,
        image: "images/workshop.jpg"
    },
    {
        id: 2,
        name: "AI and Machine Learning Seminar",
        category: "Seminar",
        date: "2026-12-15",
        venue: "Main Auditorium",
        description: "Explore artificial intelligence, machine learning and their real-world applications.",
        fee: 50,
        image: "images/seminar.jpg"
    },
    {
        id: 3,
        name: "CodeFest 2026",
        category: "Coding Competition",
        date: "2026-12-20",
        venue: "Innovation Centre",
        description: "Showcase your programming skills and solve exciting coding challenges.",
        fee: 150,
        image: "images/competition.jpg"
    },
    {
        id: 4,
        name: "Cultural Fest",
        category: "Cultural Event",
        date: "2026-12-25",
        venue: "College Ground",
        description: "Enjoy music, dance and cultural performances by talented students.",
        fee: 0,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_-xKW6Z-nb7xQW6ia8RMbjlS-ISx7jl-i2Cv5-S8H7w&s=10"
        
    },
    {
        id: 5,
        name: "Career Guidance Session",
        category: "Career Development",
        date: "2026-12-28",
        venue: "Seminar Hall",
        description: "Get career guidance and learn about interview preparation and job opportunities.",
        fee: 0,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnIdnH85cqpryc2SeEd9yeHl7vAX1U5XdVHDaItJ0Egw&s=10"
    },
    {
        id: 6,
        name: "Python Programming Workshop",
        category: "Technical Workshop",
        date: "2027-01-05",
        venue: "Computer Lab 2",
        description: "Learn Python programming concepts through practical exercises.",
        fee: 100,
        image: "images/workshop.jpg"
    }
];

// GET REGISTRATIONS FROM LOCAL STORAGE

function getRegistrations() {
    return JSON.parse(localStorage.getItem("registrations")) || [];
}

// FORMAT DATE

function formatDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString("en-IN");
}

// DISPLAY ALL EVENTS

function displayEvents(eventArray) {
    const eventList = document.getElementById("eventList");

    if (!eventList) {
        return;
    }

    eventList.innerHTML = "";

    eventArray.forEach(function (event) {
        eventList.innerHTML += `
            <div class="event-card">

                ${event.image ? `<img src="${event.image}" alt="${event.name}" class="event-image">` : ""}

                <h3>${event.name}</h3>

                <p><strong>Category:</strong> ${event.category}</p>

                <p><strong>Date:</strong> ${formatDate(event.date)}</p>

                <p><strong>Venue:</strong> ${event.venue}</p>

                <p>${event.description}</p>

                <p><strong>Fee:</strong> ₹${event.fee}</p>

                <button onclick="viewEvent(${event.id})">
                    View Details
                </button>

                <button onclick="goToRegister(${event.id})">
                    Register Now
                </button>

            </div>
        `;
    });

    var eventCards = document.getElementsByClassName("event-card");
    const noEvents = document.getElementById("noEvents");

    if (noEvents) {
        noEvents.style.display = eventCards.length === 0 ? "block" : "none";
    }
}

// SEARCH AND FILTER EVENTS

function filterEvents() {
    const searchValue = document.getElementById("searchInput").value.toLowerCase();
    const categoryValue = document.getElementById("categoryFilter").value;

    const filteredEvents = events.filter(function (event) {

        const matchesName = event.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "All" || event.category === categoryValue;

        return matchesName && matchesCategory;
    });

    displayEvents(filteredEvents);
}

// VIEW EVENT DETAILS

function viewEvent(id) {
    const event = events.find(function (item) {
        return item.id === id;
    });

    if (event) {
        alert(
            "Event Name: " + event.name +
            "\nCategory: " + event.category +
            "\nDate: " + formatDate(event.date) +
            "\nVenue: " + event.venue +
            "\nDescription: " + event.description +
            "\nFee: ₹" + event.fee
        );
    }
}

// GO TO REGISTRATION FORM

function goToRegister(id) {
    window.location.href = "events.html?event=" + id + "#registration";
}

// POPULATE EVENT DROPDOWN

function populateEventDropdown() {
    const selectedEvent = document.getElementById("selectedEvent");

    if (!selectedEvent) {
        return;
    }

    selectedEvent.innerHTML = '<option value="">Select Event</option>';

    events.forEach(function (event) {
        selectedEvent.innerHTML += `
            <option value="${event.id}">
                ${event.name}
            </option>
        `;
    });

    const urlParams = new URLSearchParams(window.location.search);
    const eventId = urlParams.get("event");

    if (eventId) {
        selectedEvent.value = eventId;
    }
}

// DISPLAY EVENTS ON HOME PAGE

function displayHomeEvents() {
    const homeEventList = document.getElementById("homeEventList");

    if (!homeEventList) {
        return;
    }

    homeEventList.innerHTML = "";

    events.slice(0, 3).forEach(function (event) {
        homeEventList.innerHTML += `
            <div class="event-card">

                ${event.image ? `<img src="${event.image}" alt="${event.name}" class="event-image">` : ""}

                <h3>${event.name}</h3>

                <p><strong>Category:</strong> ${event.category}</p>

                <p><strong>Date:</strong> ${formatDate(event.date)}</p>

                <p><strong>Venue:</strong> ${event.venue}</p>

                <p>${event.description}</p>

                <p><strong>Fee:</strong> ₹${event.fee}</p>

                <button onclick="goToRegister(${event.id})">
                    Register Now
                </button>

            </div>
        `;
    });
}

// RUN FUNCTIONS WHEN PAGE LOADS

document.addEventListener("DOMContentLoaded", function () {
    displayEvents(events);
    displayHomeEvents();
    populateEventDropdown();
});
