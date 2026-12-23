// Sends form submission data to server.py
const form = document.querySelector("#user_in");

async function sendData() {

	const formData = new FormData(form);
	console.log(Object.fromEntries(formData));

	try {
	    const response = await fetch("/submit", {
		method: "POST",
		body: formData,
		});
		console.log(await response.json());
	} catch (e) {
		console.error(e);
	}
}



form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendData();
});
