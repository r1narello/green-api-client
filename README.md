# GREEN-API Client

A lightweight web application for interacting with the GREEN-API WhatsApp API.

## Overview

GREEN-API Client is a browser-based application designed to test and interact with the GREEN-API service.

It provides a simple interface for configuring API credentials, executing requests, and viewing server responses in real time.

## Live Demo

The application is publicly available through GitHub Pages:

[GREEN-API Client](https://r1narello.github.io/green-api-client/)

No local installation is required to access the live version.

## Features

- Retrieve instance settings (`getSettings`)
- Check instance authorization status (`getStateInstance`)
- Send WhatsApp text messages (`sendMessage`)
- Send files by URL (`sendFileByUrl`)
- Display formatted JSON responses
- Validate input fields and API URLs
- Handle HTTP and network errors
- Prevent multiple simultaneous requests
- Responsive layout for desktop and mobile devices

## Technologies

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- GREEN-API

## Project Structure

```
GREEN-API Client/
├── index.html
├── styles.css
├── app.js
├── README.md
└── .gitignore
```

## Getting Started

1. Create an account on GREEN-API.
2. Create a new WhatsApp API instance.
3. Connect and authorize your WhatsApp account.
4. Open GREEN-API Client in your browser.
5. Enter your API URL, Instance ID, and API Token.
6. Select an API method and execute the request.
7. View the server response in the response panel.

## Running Locally

For local development and testing, the application requires a local HTTP server.

If Node.js is installed, run:

```
npx http-server -p 8080
```

Then open the following address in your browser:

```
http://localhost:8080
```

## Security

API credentials are entered directly into the application interface.

- Do not share your API Token publicly.
- Never commit API credentials to the repository.
- Do not expose personal or sensitive information in screenshots or demonstrations.

This project is intended for demonstration and testing purposes.

## Author

by **r1narello** from **bikosh_s**