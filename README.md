# Portfolio Assignment 3

This project is a personal portfolio website built for SWE363 Assignment 3. It extends the earlier portfolio by adding more advanced JavaScript features, external API integration, and better interactive behavior.

The website is built with plain HTML, CSS, and JavaScript. It includes a responsive one-page layout, a GitHub repositories section loaded from the GitHub API, project filtering and sorting, saved user preferences, dark mode, a session timer, and contact form validation.

## Features

- One-page portfolio layout with About, Skills, Projects, Education, Contact, and GitHub Projects sections
- Dark mode toggle with saved preference using `localStorage`
- Project explorer with filtering and sorting controls
- Visitor preferences that save a name and experience level
- Dynamic content loaded from the GitHub API
- Session timer showing how long the visitor has been on the site
- Front-end contact form validation with clear error messages
- Responsive design for desktop and mobile screens

## Technologies Used

- HTML5
- CSS3
- JavaScript
- GitHub REST API

## Project Structure

```text
202274140-TariqAlothman-assignment3/
|-- assets/
|   `-- images/
|-- css/
|   `-- styles.css
|-- docs/
|   |-- ai-usage-report.md
|   `-- technical-documentation.md
|-- js/
|   `-- script.js
|-- index.html
`-- README.md
```

## How to Run

1. Open the project folder.
2. Launch `index.html` in a browser.
3. Use the navigation links to move through the sections.
4. Try the project filter and sort controls.
5. Save visitor preferences and refresh the page to see saved state.
6. View the GitHub repositories section after the API data loads.

No installation or build step is required.

## AI Use Summary

AI was used to help with planning features, improving JavaScript logic, refining UI structure, and updating the documentation. A more detailed explanation is included in `docs/ai-usage-report.md`.

## Notes

- The contact form uses front-end validation only and does not send data to a real backend.
- The GitHub Projects section loads public repositories from the GitHub API.
- This project focuses on demonstrating Assignment 3 requirements using simple static web technologies.
