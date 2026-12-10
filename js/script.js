/* RELEASE RADAR
MTM6302 - MILESTONE 3
JAVASCRIPT IMPLEMENTATION PLAN */

/*
PROJECT PURPOSE:
Release Radar allows users to manually add and keep track of
upcoming entertainment events. Users can search for events,
choose reminders, and delete saved events.

TECHNOLOGY:
- HTML
- CSS
- JavaScript
- Browser Local Storage

No external API or database is needed.

STATUS:
The HTML and CSS interface has been prepared.
The JavaScript features described below are planned
and have not all been fully implemeted yet.
*/


/* 1. APPLICATION DATA AND VARIABLES */

// Create an array to store all the events.
let events = [];

// Store the text currently entered in the search field.
let searchQuery = "";

// Store the Local Storage key used to save events.
const STORAGE_KEY = "releaseRadarEvents";

/*
EVENT OBJECT STRUCTURE:

Each event will be saved as an object containing:

{
  id: Date.now(),
  title: "GTA VI",
  date: "2027-05-21",
  description: "Upcoming game release",
  reminder: "1 day before"
}

- id: A unique identifier used to find and delete an event.
- title: The name of the event.
- date: The event date in YYYY-MM-DD format.
- description: Extra information about the event (optional).
- reminder: The reminder option selected by the user.

All event objects will be stored together in the events array.
*/


/*  2. SELECT HTML ELEMENTS */

// Select the Add Event button.
const toggleFormButton = document.querySelector("#toggle-form-button");

// Select the dashboard layout.
const dashboardLayout = document.querySelector(".dashboard-layout");

// Select the form container and Cancel button.
const eventFormContainer = document.querySelector("#event-form-container");
const cancelFormButton = document.querySelector("#cancel-form-button");

// Select the event form.
const eventForm = document.querySelector("#event-form");

// Select the different form fields.
const titleInput = document.querySelector("#event-title");
const dateInput = document.querySelector("#event-date");
const descriptionInput = document.querySelector("#event-description");
const reminderInput = document.querySelector("#event-reminder");

// Select the search field and event list.
const searchInput = document.querySelector("#search-input");
const eventList = document.querySelector("#event-list");
// Select the Clear Saved Events button.
const clearEventsButton = document.querySelector("#clear-events-button");
const emptyStateAddButton = document.querySelector("#empty-state a");
// Select the messages shown to the user.
const successMessage = document.querySelector("#success-message");
const errorMessage = document.querySelector("#error-message");

// Select the different interface states.
const emptyState = document.querySelector("#empty-state");
const noResults = document.querySelector("#no-results");


/* 3. LOAD SAVED EVENTS */

// FUNCTION: loadEvents()
// PURPOSE: Get previously saved events from Local Storage.
//
// IMPLEMENTATION STEPS:
// 1. Check Local Storage for data saved under STORAGE_KEY.
// 2. If data exists, convert the JSON string back into a JavaScript array.
// 3. Store the restored array in the events variable.
// 4. If there is no saved data, start with an empty array.
// 5. If the saved data cannot be read or converted, handle the
//    error and start with an empty array.
// 6. Make sure the application still loads if there are no saved events.
//
// This lets users see their saved events when they come back
// to the application in the same browser.

// Retrieve previously saved events from Local Storage.
function loadEvents() {

  const savedEvents = localStorage.getItem(STORAGE_KEY);

  // Check if saved events exist.
  if (savedEvents) {

    try {

      // Convert saved JSON data into a JavaScript array.
      events = JSON.parse(savedEvents);

      // Make sure the saved data is an array.
      if (!Array.isArray(events)) {
        events = [];
      }

    } catch (error) {

      // Use an empty array if the saved data is invalid.
      events = [];

      console.error("Unable to load saved events:", error);
    }

  } else {

    // Start with an empty array if no events are saved.
    events = [];

  }

}


/* 4. SAVE EVENTS */

// FUNCTION: saveEvents()
// PURPOSE: Save the current events array in Local Storage.
//
// IMPLEMENTATION STEPS:
// 1. Convert the events array into a JSON string.
// 2. Save the JSON string using STORAGE_KEY.
// 3. If saving fails, handle the error and inform the user.
// 4. Call this function whenever the saved events change.
//
// Local Storage keeps events available after refreshing or
// reopening the application in the same browser and device.
// Save the current events array to Local Storage.
function saveEvents() {

  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));

}


/* 5. DISPLAY AND UPDATE EVENTS */

// FUNCTION: renderEvents()
// PURPOSE: Display the event cards and keep the interface updated.
//
// IMPLEMENTATION STEPS:
// 1. Clear the existing event cards from the event list.
// 2. Check if the events array contains any events.
// 3. If the array is empty:
//    - Display the "No events added yet" message.
//    - Hide the event cards and no-results message.
//    - Stop displaying event cards.
// 4. If events exist:
//    - Hide the empty state.
// 5. Compare each event title with the current search query.
// 6. If the search field is empty, display all saved events.
// 7. If the search field contains text:
//    - Convert the search query and event titles to lowercase.
//    - Find titles that contain the search text.
//    - This allows users to search using part of a title and
//      without worrying about uppercase or lowercase letters.
// 8. If no events match the search:
//    - Display "No matching events found."
//    - Hide the event cards.
// 9. For each matching event, create an event card containing:
//    - Event date.
//    - Event title.
//    - Event description, if provided.
//    - Selected reminder information, if needed.
//    - A Delete button.
// 10. Give each Delete button the ID of its event.
// 11. Add the generated cards to the event list.
// 12. Keep the interface updated whenever the events change.
//
// The event cards will be created using JavaScript instead
// of keeping the sample cards in the HTML.
// Display event cards and update the interface.
function renderEvents() {

  // Get the elements needed to display events.
  const eventList = document.getElementById("event-list");
  const emptyState = document.getElementById("empty-state");
  const noResults = document.getElementById("no-results");
  const searchInput = document.getElementById("search-input");

  // Clear the existing event cards.
  eventList.innerHTML = "";

  // Check if there are no saved events.
  if (events.length === 0) {

    emptyState.hidden = false;
    noResults.hidden = true;

    return;
  }

  // Hide the empty state when events exist.
  emptyState.hidden = true;

  // Get the search text and convert it to lowercase.
 searchQuery = searchInput.value.trim().toLowerCase();

  // Filter events based on their titles.
  const filteredEvents = events.filter(function(event) {
    return event.title.toLowerCase().includes(searchQuery);
  });

  // Check if any events match the search.
  if (filteredEvents.length === 0) {

    noResults.hidden = false;

    return;

  } else {

    noResults.hidden = true;

  }

  // Create a card for each matching event.
  filteredEvents.forEach(function(event) {

    // Create the event card.
    const eventCard = document.createElement("article");
    eventCard.className = "event-card";

    // Create the date section.
    const eventDate = document.createElement("div");
    eventDate.className = "event-date";

    const date = new Date(event.date + "T00:00:00");

    const dateMonth = document.createElement("span");
    dateMonth.className = "date-month";
    dateMonth.textContent = date.toLocaleDateString("en-CA", {
      month: "short"
    });

    const dateDay = document.createElement("span");
    dateDay.className = "date-day";
    dateDay.textContent = date.getDate();

    eventDate.append(dateMonth, dateDay);

    // Create the event details section.
    const eventDetails = document.createElement("div");
    eventDetails.className = "event-details";

    const eventTitle = document.createElement("h3");
    eventTitle.textContent = event.title;

    const eventFullDate = document.createElement("span");
    eventFullDate.className = "event-full-date";
    eventFullDate.textContent = date.toLocaleDateString("en-CA", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });

    eventDetails.append(eventTitle);

    // Display the description if one was provided.
    if (event.description) {

      const eventDescription = document.createElement("p");
      eventDescription.textContent = event.description;

      eventDetails.append(eventDescription);
    }

    eventDetails.append(eventFullDate);

    // Display the reminder if one was selected.
    if (event.reminder && event.reminder !== "No reminder") {

      const eventReminder = document.createElement("p");
      eventReminder.textContent = "Reminder: " + event.reminder;

      eventDetails.append(eventReminder);
    }

    // Create the Delete button.
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.eventId = event.id;

    eventDetails.append(deleteButton);

    // Add the date and details to the event card.
    eventCard.append(eventDate, eventDetails);

    // Add the completed card to the event list.
    eventList.append(eventCard);

  });

}

/* 6. ADD A NEW EVENT */

// FUNCTION: addEvent()
// PURPOSE: Get the form information, check it and save a new event.
//
// IMPLEMENTATION STEPS:
// 1. Listen for the event form submission.
// 2. Prevent the browser from refreshing the page.
// 3. Read the title, date, description and reminder values.
// 4. Remove any extra spaces from the event title.
// 5. Check that the title is not empty.
// 6. Check that a date has been entered.
// 7. Check that the date is valid and is today or in the future.
// 8. If validation fails:
//    - Display the error message.
//    - Do not add the event.
//    - Stop the function.
// 9. If validation passes:
//    - Create a new event object.
//    - Generate a unique ID for the event.
//    - Include the title, date, description and reminder.
// 10. Add the new object to the events array.
// 11. Save the updated array to Local Storage.
// 12. Clear the form fields.
// 13. Display the success message.
// 14. Refresh the event list to show the new event.
// 15. Hide any previous error or no-results messages.

// Get the form information, validate it, and save a new event.
function addEvent(event) {

  // Prevent the page from refreshing when the form is submitted.
  event.preventDefault();

  // Get the values entered in the form.
  const title = titleInput.value.trim();
  const date = dateInput.value;
  const description = descriptionInput.value.trim();
  const reminder = reminderInput.value;

  // Hide previous feedback messages.
  successMessage.hidden = true;
  errorMessage.hidden = true;

  // Check that the event title is not empty.
  if (title === "") {
    errorMessage.textContent = "Please enter an event title.";
    errorMessage.hidden = false;
    return;
  }

  // Validate the selected event date.
  if (!validateEventDate(date)) {
    errorMessage.textContent = "Please select today or a future date.";
    errorMessage.hidden = false;
    return;
  }

  // Create a new event object.
  const newEvent = {
    id: Date.now().toString(),
    title: title,
    date: date,
    description: description,
    reminder: reminder
  };

  // Add the new event to the events array.
  events.push(newEvent);

  // Save the updated events array to Local Storage.
  saveEvents();

  // Clear the form fields.
  eventForm.reset();

  // Display the success message.
  successMessage.textContent = "Event added successfully!";
  successMessage.hidden = false;

  // Refresh the event list.
  renderEvents();

  // Hide the no-results message.
  noResults.hidden = true;
}

/*  7. VALIDATE EVENT DATES */

// FUNCTION: validateEventDate()
// PURPOSE: Make sure the event date is valid.
//
// IMPLEMENTATION STEPS:
// 1. Read the date entered by the user.
// 2. Check that a date has been selected.
// 3. Compare the selected date with today's date.
// 4. Do not allow dates earlier than today.
// 5. Accept today's date and future dates.
// 6. Return whether the date is valid.
//
// The date input should also use today's date as its
// minimum allowed value when the application starts.

// Check whether an event date is valid.
function validateEventDate(date) {

  // Check that a date has been entered.
  if (!date) {
    return false;
  }

  // Get today's date.
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Convert the selected date into a Date object.
  const selectedDate = new Date(date + "T00:00:00");

  // Accept today and future dates only.
  return !isNaN(selectedDate.getTime()) && selectedDate >= today;
}


// Set today as the minimum selectable event date.
function setMinimumEventDate() {

  // Get today's date.
  const today = new Date();

  // Format today's date as YYYY-MM-DD.
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  // Set the minimum date on the event date input.
  dateInput.min = `${year}-${month}-${day}`;
}

/* 8. SEARCH SAVED EVENTS */

// FUNCTION: searchEvents()
// PURPOSE: Filter the event list as the user types.
//
// IMPLEMENTATION STEPS:
// 1. Listen for input in the search field.
// 2. Read the current search text.
// 3. Convert the search text to lowercase.
// 4. Store it in the searchQuery variable.
// 5. Call renderEvents() to refresh the event list.
// 6. Display only event titles that contain the search text.
// 7. If nothing matches, display the no-results message.
// 8. If the search field is cleared, display all saved events.
//
// Search should update right away without needing a button click.

// Filter the event list based on the search input.
function searchEvents() {

  // Get the search text and convert it to lowercase.
  searchQuery = searchInput.value.trim().toLowerCase();

  // Refresh the displayed event cards.
  renderEvents();
}

/* 9. DELETE AN EVENT */

// FUNCTION: deleteEvent(id)
// PURPOSE: Remove an event selected by the user.
//
// IMPLEMENTATION STEPS:
// 1. Receive the unique ID of the selected event.
// 2. Find the event that matches that ID.
// 3. Display a browser confirmation message using confirm().
// 4. If the user selects Cancel:
//    - Stop the function.
//    - Keep the event in the array.
// 5. If the user selects OK:
//    - Remove the selected event from the events array.
//    - Save the updated array to Local Storage.
//    - Refresh the event list.
// 6. If no events remain, display the empty state.
//
// The event should only be deleted after the user confirms.

// Remove an event after the user confirms deletion.
function deleteEvent(id) {

  // Ask the user to confirm deletion.
  const confirmed = confirm("Are you sure you want to delete this event?");

  // Stop if the user cancels.
  if (!confirmed) {
    return;
  }

  // Remove the selected event from the events array.
  events = events.filter(function(event) {
    return event.id !== id;
  });

  // Save the updated events array.
  saveEvents();

  // Refresh the event list.
  renderEvents();

}

/* 10. EVENT REMINDERS */

// FUNCTION: checkReminders()
// PURPOSE: Check if any saved event reminders are due.
//
// IMPLEMENTATION STEPS:
// 1. Run this function when the application opens.
// 2. Check each saved event.
// 3. Ignore events where the reminder is "No reminder".
// 4. Calculate the reminder date based on the selected option:
//    - On the day: event date.
//    - 1 day before: one day before the event.
//    - 1 week before: seven days before the event.
// 5. Compare the calculated reminder date with today's date.
// 6. If a reminder is due, display an in-app reminder message.
// 7. Do not send push notifications or emails.
//
// Reminders will only show when the user opens the application
// on the date their reminder is due.

// Check whether any saved event reminders are due.
function checkReminders() {

  // Get today's date.
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Check each saved event.
  events.forEach(function(event) {

    // Ignore events without a reminder.
    if (!event.reminder || event.reminder === "No reminder") {
      return;
    }

    // Get the event date.
    const eventDate = new Date(event.date + "T00:00:00");

    // Calculate the reminder date.
    const reminderDate = new Date(eventDate);

    if (event.reminder === "1 day before") {
      reminderDate.setDate(reminderDate.getDate() - 1);
    } else if (event.reminder === "1 week before") {
      reminderDate.setDate(reminderDate.getDate() - 7);
    }

    // Check whether the reminder is due today.
    if (reminderDate.getTime() === today.getTime()) {
      alert("Reminder: " + event.title + " is coming up!");
    }

  });

}


/* 11. CLEAR SAVED DATA */

// PURPOSE: Handle situations where saved event data is removed.
//
// IMPLEMENTATION STEPS:
// 1. Check Local Storage when the application starts.
// 2. If the STORAGE_KEY does not exist, use an empty events array.
// 3. If the user clears the browser's site data, previously saved
//    events will no longer be available.
// 4. When the application is opened again, display the empty state.
// 5. If Local Storage contains invalid data, handle the error
//    and start with an empty events array.
//
// No separate Clear All button is included because it is not
// part of the aproved project scope.



/* 12. DOM EVENT LISTENERS */

// EVENT: Event form submission.
//
// IMPLEMENTATION STEPS:
// 1. Listen for the form submit event.
// 2. Prevent the default page refresh.
// 3. Call addEvent() to read, validate and save the event.


// EVENT: Search input.
// Listen for changes in the search field.
searchInput.addEventListener("input", searchEvents);
//
// IMPLEMENTATION STEPS:
// 1. Listen for the input event.
// 2. Call searchEvents() whenever the user types.
// 3. Refresh the displayed event cards.


// EVENT: Delete button clicks.
// Listen for clicks on Delete buttons.
eventList.addEventListener("click", function(event) {

  // Check whether the clicked element is a Delete button.
  if (event.target.classList.contains("delete-button")) {

    // Get the ID of the event to delete.
    const eventId = event.target.dataset.eventId;

    // Delete the selected event.
    deleteEvent(eventId);
  }

});
//
// IMPLEMENTATION STEPS:
// 1. Listen for clicks on the event list.
// 2. Check whether the clicked element is a Delete button.
// 3. Read the event ID connected to that button.
// 4. Call deleteEvent() with the selected event ID.
//
// Use event delegation so Delete buttons created later
// by JavaScript will also work.


// EVENT: Add Event button click.
// Show the Add Event form when the button is clicked.
toggleFormButton.addEventListener("click", function() {
  eventFormContainer.hidden = false;
  dashboardLayout.classList.add("form-open");
  toggleFormButton.setAttribute("aria-expanded", "true");
});
//
// IMPLEMENTATION STEPS:
// 1. Listen for clicks on the Add Event button.
// 2. Remove the hidden attribute from the form container.
// 3. Add the "form-open" class to the dashboard layout.
// 4. Change aria-expanded to true.
// 5. Allow the user to access the event form.


// EVENT: Cancel button click.
// Hide the Add Event form when Cancel is clicked.
cancelFormButton.addEventListener("click", function() {
  eventFormContainer.hidden = true;
  dashboardLayout.classList.remove("form-open");
  toggleFormButton.setAttribute("aria-expanded", "false");
});
// Listen for clicks on the Clear Saved Events button.
clearEventsButton.addEventListener("click", clearSavedEvents);
emptyStateAddButton.addEventListener("click", function(event) {
  event.preventDefault();

  eventFormContainer.hidden = false;
  dashboardLayout.classList.add("form-open");
  toggleFormButton.setAttribute("aria-expanded", "true");

  titleInput.focus();
});
//
// IMPLEMENTATION STEPS:
// 1. Listen for clicks on the Cancel button.
// 2. Add the hidden attribute back to the form container.
// 3. Remove the "form-open" class from the dashboard layout.
// 4. Change aria-expanded to false.
// 5. Return the user to the dashboard without submitting the form.

// Listen for event form submissions.
eventForm.addEventListener("submit", addEvent);
// Clear all saved events after user confirmation.
function clearSavedEvents() {

  // Check whether there are any events to clear.
  if (events.length === 0) {
    return;
  }

  // Ask the user to confirm clearing all events.
  const confirmed = confirm("Are you sure you want to clear all saved events?");

  // Stop if the user cancels.
  if (!confirmed) {
    return;
  }

  // Empty the events array.
  events = [];

  // Remove only Release Radar's saved events from Local Storage.
  localStorage.removeItem(STORAGE_KEY);

  // Clear the search field.
  searchInput.value = "";
  searchQuery = "";

  // Hide previous feedback messages.
  successMessage.hidden = true;
  errorMessage.hidden = true;

  // Refresh the event list.
  renderEvents();
}

/* 13. APPLICATION STARTUP */
// Set today's date as the minimum allowed date.
setMinimumEventDate();

// Load saved events from Local Storage.
loadEvents();

// Display the saved events.
renderEvents();

// Check whether any reminders are due today.
checkReminders();

// Keep the Add Event form hidden when the app first opens.
eventFormContainer.hidden = true;
dashboardLayout.classList.remove("form-open");
toggleFormButton.setAttribute("aria-expanded", "false");
// When the page first loads:
//
// 1. Set the minimum allowed event date to today.
// 2. Call loadEvents() to retrieve saved event information.
// 3. Call renderEvents() to display the current application state.
// 4. Call checkReminders() to check for reminders due today.
//
// If there are no saved events, display the empty state.
// If saved events exist, display the saved event cards.
//
// The application should be ready for the user to add,
// search and manage events.
// 5. Make sure the Add Event form is hidden when the page loads.
// 6. Set aria-expanded on the Add Event button to false.

/* 14. OPEN AND CLOSE THE ADD EVENT FORM */

// PURPOSE: Allow users to show or hide the Add Event form.

// FUNCTION: toggleEventForm()
// IMPLEMENTATION STEPS:
// 1. Listen for clicks on the Add Event button.
// 2. Remove the hidden attribute from the form container.
// 3. Add the "form-open" class to the dashboard layout.
// 4. Update aria-expanded to true.
// 5. When the Cancel button is clicked:
//    - Hide the form container.
//    - Remove the "form-open" class from the dashboard layout.
//    - Update aria-expanded to false.
// 6. Keep the form hidden when the application first opens.

// This keeps the dashboard focused on upcoming events
// until the user decides to add a new event.