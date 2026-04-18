# Technical Documentation

## 1. Project Overview

This project is a personal portfolio website developed for SWE363 Assignment 3. It builds on the earlier portfolio assignments by adding advanced front-end functionality such as API integration, more complex JavaScript logic, saved application state, and client-side validation.

The project uses plain HTML, CSS, and JavaScript without external frameworks. The goal is to demonstrate stronger programming skills while keeping the structure simple and easy to understand.

## 2. Main Objectives

The main objectives of this project were:

- create a more dynamic portfolio website
- integrate at least one external API
- add more advanced logic using conditions and multiple steps
- manage state using browser storage
- improve user interaction with validation and feedback
- document the implementation clearly

## 3. File Organization

The project is divided into separate files and folders:

- `index.html` contains the page structure and content
- `css/styles.css` contains styling, layout rules, and responsive design
- `js/script.js` contains all interactive behavior
- `assets/images/` stores theme toggle icons
- `docs/technical-documentation.md` explains the technical implementation
- `docs/ai-usage-report.md` explains how AI tools were used

This separation keeps the code organized and easier to maintain.

## 4. HTML Structure

The page is designed as a one-page portfolio with semantic sections:

- `About` includes a short introduction and three live stats
- `Skills` lists technical and design-related strengths
- `Projects` contains a filterable and sortable project explorer
- `GitHub Projects` shows repositories fetched from the GitHub API
- `Education` presents academic information
- `Contact` contains a form with client-side validation

The page also includes:

- a header with personal information and theme toggle
- a navigation bar with anchor links
- a footer with a copyright line

## 5. CSS Design Approach

The stylesheet uses CSS custom properties for colors and theme values. This makes it easier to support both light mode and dark mode.

### Theme Management

- `:root` contains the default light theme values
- `body.dark-mode` overrides the values for dark mode
- the JavaScript toggles the `dark-mode` class on the `body`

### Layout

The layout uses:

- a centered content width
- reusable `.panel` containers for sections
- CSS grid for the hero area, project cards, controls, and skill cards
- media queries to stack content on smaller screens

### Reusable Styles

The CSS includes reusable classes for:

- project cards
- stat cards
- buttons
- forms
- section containers

This approach reduces repeated styling and keeps the code cleaner.

## 6. JavaScript Functionality

The JavaScript file contains multiple self-invoking functions, each responsible for a feature.

### 6.1 Theme Toggle

The theme toggle:

- switches between light mode and dark mode
- updates the icon and accessibility label
- saves the theme in `localStorage`

This allows the user preference to stay active after refreshing the page.

### 6.2 Visitor Preferences and State Management

The visitor preferences feature allows the user to:

- enter a display name
- choose an experience level
- save preferences in `localStorage`

These values are used to:

- update the greeting text
- change the selected track label
- affect which projects are shown in the project explorer

### 6.3 Project Filtering and Sorting

The project explorer uses a hardcoded array of project objects. Each project includes:

- title
- category
- level
- year
- description

The interface supports:

- filtering by category
- sorting by newest, oldest, or title
- changing visible projects based on the selected experience level

The logic works as follows:

- `beginner` shows beginner projects only
- `intermediate` shows beginner and intermediate projects
- `advanced` allows all matching projects

This demonstrates multi-step conditional logic.

### 6.4 Session Timer

A timer starts when the page loads and updates every second. It shows how long the visitor has been on the website in `MM:SS` format.

This feature adds a small real-time behavior to the page.

### 6.5 GitHub API Integration

The website fetches public repositories from:

`https://api.github.com/users/TariqAlothman/repos`

The JavaScript then:

- checks if the request was successful
- converts the response to JSON
- filters out forked repositories
- sorts the repositories by most recent update
- shows the first four repositories
- displays a friendly message if the request fails

This section demonstrates external API integration and error handling.

### 6.6 Contact Form Validation

The contact form uses front-end validation before showing a success message.

The script checks:

- name is not empty
- email is not empty
- email format is valid
- message is not empty
- message length is at least 10 characters

If a rule fails, the page shows a specific message. If all checks pass, the form shows a success message and resets.

## 7. Performance and Code Quality

This project applies simple performance and quality improvements:

- small local image assets are used for theme icons
- CSS and JavaScript are separated into dedicated files
- reusable classes reduce duplication
- unnecessary frameworks and libraries are avoided
- the layout is responsive and lightweight

Because the project is static and small, performance remains good without complex optimization steps.

## 8. Limitations

The project still has some limitations:

- the contact form does not send data to a backend
- project data in the main Projects section is manually defined
- the GitHub API section depends on network access and public repositories

## 9. Conclusion

This assignment demonstrates how a simple portfolio can be improved with more advanced front-end features. It combines semantic HTML, structured CSS, JavaScript logic, local state management, API integration, and validation in a clear and organized project.
