
// UPDATE DASHBOARD STATISTICS

function updateDashboard() {
    const registrations = getRegistrations();

    const totalEvents = events.length;

    const totalRegistrations = registrations.length;

    const technicalEvents = events.filter(function(event) {
        return event.category === "Technical Workshop";
    }).length;

    const culturalEvents = events.filter(function(event) {
        return event.category === "Cultural Event";
    }).length;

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
