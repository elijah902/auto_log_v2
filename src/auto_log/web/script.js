// Handle google picker logic

const SCOPES = 'https://www.googleapis.com/auth/drive.file';

const CLIENT_ID = window.CONFIG ? window.CONFIG.CLIENT_ID;
const APP_ID = window.CONFIG ? window.CONFIG.APP_ID;
const API_KEY = window.CONFIG ? window.CONFIG.API_KEY;

let tokenClient;
let accessToken = null;
let pickerInited = false;
let gisInited = false;

// Initialize button visibility on load
document.addEventListener("DOMContentLoaded", () => {
    const authBtn = document.getElementById('authorize_button');
    const signoutBtn = document.getElementById('signout_button');
    if (authBtn) authBtn.style.visibility = 'hidden';
    if (signoutBtn) signoutBtn.style.visibility = 'hidden';
});

// Google API Loader callbacks
function gapiLoaded() {
    gapi.load('client:picker', initializePicker);
}

async function initializePicker() {
    await gapi.client.load('https://www.googleapis.com/discovery/v1/apis/drive/v3/rest');
    pickerInited = true;
    maybeEnableButtons();
}

function gisLoaded() {
    tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: CLIENT_ID,
        scope: SCOPES,
        callback: '', // defined dynamically in handleAuthClick
    });
    gisInited = true;
    maybeEnableButtons();
}

// Enable user interaction after libraries load
function maybeEnableButtons() {
    if (pickerInited && gisInited) {
        const authBtn = document.getElementById('authorize_button');
        if (authBtn) authBtn.style.visibility = 'visible';
    }
}

// Handle Authorization & Auth Click
function handleAuthClick() {
    tokenClient.callback = async (response) => {
        if (response.error !== undefined) {
            throw response;
        }
        accessToken = response.access_token;
        const signoutBtn = document.getElementById('signout_button');
        const authBtn = document.getElementById('authorize_button');
        
        if (signoutBtn) signoutBtn.style.visibility = 'visible';
        if (authBtn) authBtn.innerText = 'Refresh';
        
        await createPicker();
    };

    if (accessToken === null) {
        tokenClient.requestAccessToken({ prompt: 'consent' });
    } else {
        tokenClient.requestAccessToken({ prompt: '' });
    }
}

// Sign out user
function handleSignoutClick() {
    if (accessToken) {
        google.accounts.oauth2.revoke(accessToken);
        accessToken = null;
        const content = document.getElementById('content');
        const authBtn = document.getElementById('authorize_button');
        const signoutBtn = document.getElementById('signout_button');

        if (content) content.innerText = '';
        if (authBtn) authBtn.innerText = 'Authorize';    
        if (signoutBtn) signoutBtn.style.visibility = 'hidden';
    }
}

// Create and render Google Picker object
function createPicker() {
    const view = new google.picker.View(google.picker.ViewId.DOCS);
    const picker = new google.picker.PickerBuilder()
        .setDeveloperKey(API_KEY)
        .setAppId(APP_ID)
        .setOAuthToken(accessToken)
        .addView(view)
        .addView(new google.picker.DocsUploadView())
        .setCallback(pickerCallback)
        .build();
    picker.setVisible(true);
}

// Handle file selection from Picker
async function pickerCallback(data) {
    if (data.action === google.picker.Action.PICKED) {
        let text = `Google Picker response: \n${JSON.stringify(data, null, 2)}\n`;
        const selectedDoc = data[google.picker.Response.DOCUMENTS][0];
        const fileId = selectedDoc[google.picker.Document.ID];
        console.log("Selected file ID:", fileId);

        const res = await gapi.client.drive.files.get({
            fileId: fileId,
            fields: '*',
        });
        text += `Drive API response for first document: \n${JSON.stringify(res.result, null, 2)}\n`;
        
        const content = document.getElementById('content');
        if (content) content.innerText = text;
    }
}

// Handle user name form submission
const form = document.querySelector("#user_in");
if (form) {
    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const formData = new FormData(form);
        try {
            const response = await fetch("/submit", {
                method: "POST",
                body: formData,
            });
            const result = await response.text();
            console.log("Server response:", result);
        } catch (e) {
            console.error(e);
        }
    });
}
//  fetch('/submit', {method:'POST', body: new URLSearchParams({spreadsheet_id: fileId, name: ...})}?
