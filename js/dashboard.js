
// UPDATE DASHBOARD STATISTICS

function updateDashboard() {

    const registrations = getRegistrations();

    const totalEvents = events.length;

    const totalRegistrations = registrations.length;


    // COUNT TECHNICAL EVENTS

    const technicalEvents = events.filter(function(event) {
        return event.category === "Technical Workshop";
    }).length;


    // COUNT CULTURAL EVENTS

    const culturalEvents = events.filter(function(event) {
        return event.category === "Cultural Event";
    }).length;


    // COUNT CANCELLED REGISTRATIONS

    const cancelledRegistrations = registrations.filter(function(registration) {
        return registration.status === "Cancelled";
    }).length;


    // DISPLAY STATISTICS

    document.getElementById("totalEvents").textContent = totalEvents;

    document.getElementById("totalRegistrations").textContent =
        totalRegistrations;

    document.getElementById("technicalEvents").textContent =
        technicalEvents;

    document.getElementById("culturalEvents").textContent =
        culturalEvents;

    document.getElementById("cancelledRegistrations").textContent =
        cancelledRegistrations;
}


// RUN WHEN PAGE LOADS

document.addEventListener("DOMContentLoaded", function() {

    updateDashboard();

});
