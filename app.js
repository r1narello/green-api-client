// ==========================================
// GREEN-API Client
// ==========================================


// 1. Get HTML Elements

const idInstanceInput = document.getElementById("idInstance");
const apiTokenInput = document.getElementById("apiTokenInstance");
const apiUrlInput = document.getElementById("apiUrl");

const getSettingsButton = document.getElementById("getSettings");
const getStateInstanceButton = document.getElementById("getStateInstance");

const chatIdInput = document.getElementById("chatId");
const messageTextInput = document.getElementById("messageText");
const sendMessageButton = document.getElementById("sendMessage");

const fileChatIdInput = document.getElementById("fileChatId");
const fileUrlInput = document.getElementById("fileUrl");
const fileNameInput = document.getElementById("fileName");
const sendFileByUrlButton = document.getElementById("sendFileByUrl");

const responseOutput = document.getElementById("responseOutput");


// 2. Button State Management

let isRequestInProgress = false;

function updateButtonState(button, inputs) {
  const isReady = inputs.every(input => input.value.trim() !== "");

  button.classList.toggle("is-ready", isReady);
  button.disabled = !isReady || isRequestInProgress;
}

function setupButtonState(button, inputs) {
  inputs.forEach(input => {
    input.addEventListener("input", () => {
      updateButtonState(button, inputs);
    });
  });

  updateButtonState(button, inputs);
}


// Configure Button States

const buttonInputs = new Map([
  [getSettingsButton, [
    apiUrlInput,
    idInstanceInput,
    apiTokenInput
  ]],

  [getStateInstanceButton, [
    apiUrlInput,
    idInstanceInput,
    apiTokenInput
  ]],

  [sendMessageButton, [
    chatIdInput,
    messageTextInput
  ]],

  [sendFileByUrlButton, [
    fileChatIdInput,
    fileUrlInput,
    fileNameInput
  ]]
]);

buttonInputs.forEach((inputs, button) => {
  setupButtonState(button, inputs);
});

function updateAllButtonStates() {
  buttonInputs.forEach((inputs, button) => {
    updateButtonState(button, inputs);
  });
}


// 3. Display Server Response

function displayResponse(data) {
  responseOutput.value = JSON.stringify(data, null, 4);
}


// 4. API Configuration

function getApiUrl() {
  const idInstance = idInstanceInput.value.trim();
  const apiToken = apiTokenInput.value.trim();
  const apiUrl = apiUrlInput.value.trim().replace(/\/+$/, "");

  if (!idInstance || !apiToken || !apiUrl) {
    throw new Error(
      "Please enter API URL, Instance ID and API Token."
    );
  }

  let parsedUrl;

  try {
    parsedUrl = new URL(apiUrl);
  } catch {
    throw new Error("Please enter a valid API URL.");
  }

  if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
    throw new Error("API URL must use HTTP or HTTPS.");
  }

  if (parsedUrl.pathname !== "/" || parsedUrl.search || parsedUrl.hash) {
    throw new Error("Please enter the API host without an additional path.");
  }

  return `${apiUrl}/waInstance${idInstance}`;
}


// 5. Read Server Response

async function readResponseBody(response) {
  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}


// 6. Handle HTTP Requests

async function makeRequest(method, options = {}) {

  if (isRequestInProgress) {
    return;
  }

  isRequestInProgress = true;
  updateAllButtonStates();

  try {
    const apiUrl = getApiUrl();
    const apiToken = apiTokenInput.value.trim();

    const response = await fetch(
      `${apiUrl}/${method}/${apiToken}`,
      options
    );

    const data = await readResponseBody(response);

    if (!response.ok) {
      throw new Error(
        `HTTP ${response.status}: ${
          data ? JSON.stringify(data) : "Empty response"
        }`
      );
    }

    displayResponse(data ?? {});

  } catch (error) {
    displayResponse({
      error: error instanceof TypeError
        ? "Network error. Please check your connection and API URL."
        : error.message
    });

  } finally {
    isRequestInProgress = false;
    updateAllButtonStates();
  }
}


// 7. GET Request

function makeGetRequest(method) {
  return makeRequest(method);
}


// 8. POST Request

function makePostRequest(method, payload) {
  return makeRequest(method, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
}


// 9. Get Settings

getSettingsButton.addEventListener("click", () => {
  makeGetRequest("getSettings");
});


// 10. Get State Instance

getStateInstanceButton.addEventListener("click", () => {
  makeGetRequest("getStateInstance");
});


// 11. Send Message

sendMessageButton.addEventListener("click", () => {
  const chatId = chatIdInput.value.trim();
  const message = messageTextInput.value.trim();

  if (!chatId || !message) {
    displayResponse({
      error: "Please enter Chat ID and Message."
    });
    return;
  }

  makePostRequest("sendMessage", {
    chatId: chatId,
    message: message
  });
});


// 12. Send File by URL

sendFileByUrlButton.addEventListener("click", () => {
  const chatId = fileChatIdInput.value.trim();
  const urlFile = fileUrlInput.value.trim();
  const fileName = fileNameInput.value.trim();

  if (!chatId || !urlFile || !fileName) {
    displayResponse({
      error: "Please enter Chat ID, File URL and File Name."
    });
    return;
  }

  let parsedFileUrl;

  try {
    parsedFileUrl = new URL(urlFile);
  } catch {
    displayResponse({
      error: "Please enter a valid File URL."
    });
    return;
  }

  if (parsedFileUrl.protocol !== "https:" && parsedFileUrl.protocol !== "http:") {
    displayResponse({
      error: "File URL must use HTTP or HTTPS."
    });
    return;
  }

  makePostRequest("sendFileByUrl", {
    chatId: chatId,
    urlFile: urlFile,
    fileName: fileName
  });
});
