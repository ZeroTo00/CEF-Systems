// GTA SAMP CEF Bridge Integration
console.log("Scoreboard CEF: Loading...");

/**
 * Global function called by the game (SA-MP) to pass data to the CEF UI.
 * This matches the pattern seen in Nectar_Status.
 * @param {string|object} data - A JSON string or object containing scoreboard data.
 */
function receiveData(data) {
    try {
        let parsedData = (typeof data === 'string') ? JSON.parse(data) : data;

        // Update Board Data
        if (parsedData.action === "update" || parsedData.my_fullname) {
            updateScoreboard(parsedData);
        }
    } catch (e) {
        console.error("Scoreboard CEF: parse error ->", e.message);
    }
}

// Map "update" to receiveData as well, just in case the plugin uses event names
window.receiveData = receiveData;
window.update = receiveData;

/**
 * Updates the DOM with the provided data.
 */
function updateScoreboard(data) {
    if (data.my_fullname) $("#my_fullname").text(data.my_fullname);
    if (data.my_job) $("#my_job").text(data.my_job);
    if (data.my_id !== undefined) $("#my_id").text(data.my_id);
    if (data.my_phonenumber) $("#my_phonenumber").text(data.my_phonenumber);
    if (data.players !== undefined) $("#players").text(data.players);

    // Job Counts
    if (data.ems !== undefined) $("#ems").text(data.ems);
    if (data.police !== undefined) $("#police").text(data.police);
    if (data.mc !== undefined) $("#mc").text(data.mc);
    if (data.council !== undefined) $("#council").text(data.council);
}

// Initial state
$(document).ready(function () {
    $("#app").show(); // Ensure visibility if cef_create_browser doesn't hide it
});

// For testing in browser:
// receiveData(JSON.stringify({
//     action: "toggle",
//     display: true
// }));
// receiveData(JSON.stringify({
//     action: "update",
//     my_fullname: "John Doe",
//     my_job: "EMS",
//     my_id: 42,
//     my_phonenumber: "555-0199",
//     players: 128,
//     ems: 5,
//     police: 12,
//     mc: 3,
//     council: 1
// }));
