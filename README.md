---
title: React Chatbot Test
emoji: 🐠
colorFrom: indigo
colorTo: red
sdk: static
pinned: false
app_build_command: npm run build
app_file: build/index.html
license: mit
short_description: Test static sdk react template
---

# A Chatbot built with React

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Features

- Get Hugging Face Access Token from environment variable.
- Test dummy user input and show response in console log.
- Support UI to send user input and get dummy response.
- Keep user input and response in chat history.

## Usage

### Prerequisite

- Create a test token on Hugging Face with read access only.
- Export it in your shell:\
  `export REACT_APP_HF_TOKEN=your_test_token`

### Security note

- The token is bundled into client-side JS and visible in browser DevTools.
- For testing, create a temporary token with read-only permission.
- After testing, revoke or delete the token to prevent exposure.

### Development mode

- `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### Production mode

- `npm run build`
- `npx serve -s build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.
