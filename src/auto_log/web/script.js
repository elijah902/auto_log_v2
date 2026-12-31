// Handle google picker logic

const SCOPES = 'https://www.googleapis.com/auth/drive.file';

const CLIENT_ID = window.CONFIG ? window.CONFIG.CLIENT_ID : '';
const APP_ID = window.CONFIG ? window.CONFIG.APP_ID : '';
const API_KEY = window.CONFIG ? window.CONFIG.API_KEY : '';

let tokenClient;
let accessToken = null;
let pickerInited = false;
let gisInited = false;
let spreadsheetId = null;

      // Use the API Loader script to load google.picker.
      function onApiLoad() {
        gapi.load('picker', onPickerApiLoad);
      }

      function onPickerApiLoad() {
        pickerInited = true;
      }

      function gisLoaded() {
        // Replace with your client ID and required scopes.
        tokenClient = google.accounts.oauth2.initTokenClient({
          client_id: CLIENT_ID,
          scope: SCOPES,
          callback: '', // defined later
        });
        gisInited = true;
    }

    // Create and render a Google Picker object for selecting from Drive.
    function createPicker() {
      const showPicker = () => {
        // Replace with your API key and App ID.
        const picker = new google.picker.PickerBuilder()
            .addView(google.picker.ViewId.SPREADSHEETS)
            .setOAuthToken(accessToken)
            .setDeveloperKey(API_KEY)
            .setCallback(pickerCallback)
            .setAppId(APP_ID)
            .build();
        picker.setVisible(true);
      }

      // Request an access token.
      tokenClient.callback = async (response) => {
        if (response.error !== undefined) {
          throw (response);
        }
        accessToken = response.access_token;
        showPicker();
      };

      if (accessToken === null) {
        // Prompt the user to select a Google Account and ask for consent to share their data
        // when establishing a new session.
        tokenClient.requestAccessToken({prompt: 'consent'});
      } else {
        // Skip display of account chooser and consent dialog for an existing session.
        tokenClient.requestAccessToken({prompt: ''});
      }
    }

// A callback implementation
function pickerCallback(data) {
  if (data[google.picker.Response.ACTION] == google.picker.Action.PICKED) {
  const doc = data[google.picker.Response.DOCUMENTS][0];
  spreadsheetId = doc[google.picker.Document.ID];
}
}

// ai 
function handleSignoutClick() {
  if (accessToken === null) return;
  google.accounts.oauth2.revoke(accessToken);
  accessToken = null;
  spreadsheetId = null;
  showMessage('Signed out');
}

// Handle user name form submission
const form = document.querySelector("#user_in");
if (form) {
    form.addEventListener("submit", async (event) => {
        event.preventDefault();
	if (!spreadsheetId) {
	    alert("Choose a spreadsheet first");
	    return;
	}
        const body = new URLSearchParams(new FormData(form));
	body.append('spreadsheet_id', spreadsheetId);
        //const formData = new FormData(form);
        try {
            const response = await fetch("/submit", {
                method: "POST",
                body: body
	    }); 
            const result = await response.text(); 
            console.log("Server response:", result);
	    } catch (e) {
            console.error(e);
        }
    });
}

//  fetch('/submit', {method:'POST', body: new URLSearchParams({spreadsheet_id: fileId, name: ...})}?
