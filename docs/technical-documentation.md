# Technical Documentation

## 1. Project Overview

This project is a personal portfolio webpage created as part of the SWE363 assignment. The website is designed as a one-page layout that presents personal information, technical skills, projects, education, and a contact form.

The implementation uses only HTML, CSS, and JavaScript. The main idea behind the project was to build a clean static website with a small amount of interactivity while keeping the code easy to understand and organize.

## 2. Objectives

The main objectives of this project were:

- build a complete portfolio page using semantic HTML
- style the page using custom CSS
- add a simple interactive feature with JavaScript
- organize files in a clear structure
- practice front-end development without relying on external frameworks

## 3. File Organization

The project is divided into separate folders based on purpose:

- `index.html` contains the page structure and content
- `css/styles.css` contains the visual design and responsive rules
- `js/script.js` contains the interactive behavior
- `assets/images/` stores the icons used for the theme toggle
- `docs/` stores supporting project documentation

This separation makes the project easier to maintain because content, styling, behavior, and documentation are not mixed together.

## 4. HTML Structure

The page is built around a simple one-page portfolio format.

### Header

The header contains:

- the page title with the student name
- a short academic description
- location and email information
- a button used to toggle between light and dark mode

### Navigation

A navigation block is included with anchor links that jump to the following sections:

- About Me
- Skills
- Projects
- Education
- Contact

This allows the user to move through the page quickly without leaving the current document.

### Main Sections

The main content is divided into semantic `section` elements:

- `AboutMe` introduces personal interests and background
- `Skills` lists technical and design-related skills
- `Projects` highlights example work
- `Education` shows academic information and courses
- `Contact` contains a form with name, email, and message fields

The project also uses an `article` element inside the Projects section to separate individual project entries.

### Footer

The footer contains a simple copyright line.

## 5. CSS Design Approach

The stylesheet uses CSS custom properties to manage colors. This makes it easier to switch between themes and keep the design consistent.

### Theme Variables

The `:root` selector defines the default light theme values such as:

- background color
- surface color
- main text color
- muted text color
- accent color
- border color

The `.dark-mode` class on the `body` overrides these variables with darker values. Because the rest of the stylesheet depends on the variables, the theme changes without rewriting each component separately.

### Layout and Typography

The page uses:

- a centered content width for the header, main area, and footer
- a serif font stack for a more formal portfolio style
- bordered content sections with rounded corners
- spacing and line-height rules to improve readability

The navigation is displayed vertically using flexbox and fixed positioning.

### Forms and Buttons

The contact form is styled with:

- consistent spacing between fields
- visible borders and rounded corners
- focus outlines for better usability
- a styled submit button with hover and active states

### Responsive Behavior

Media queries are used to slightly adjust spacing and heading sizes on different screen widths. The project includes some responsiveness, although the layout could still be improved further for very small screens because the navigation remains fixed on the page.

## 6. JavaScript Functionality

The JavaScript file contains two self-invoking functions.

### Theme Toggle

The first function handles dark mode behavior:

- it selects the toggle button and icon
- it checks whether a saved theme exists in `localStorage`
- it applies the `dark-mode` class if the saved theme is dark
- it updates the icon and accessibility labels
- it listens for button clicks and saves the selected mode

This allows the theme preference to stay the same even after refreshing the page.

### Contact Form Handling

The second function handles the contact form on the client side:

- it selects the form
- it creates a status message element dynamically
- it prevents the default form submission
- it shows a confirmation message
- it clears the form fields

This part is only for front-end interaction and does not connect to any server or database.

## 7. Design Decisions

Some key design decisions in this project were:

- using a one-page structure to keep the assignment simple and easy to navigate
- using semantic HTML elements to improve readability and structure
- adding dark mode because it is a practical and visible JavaScript feature
- separating files by responsibility to keep the project organized
- keeping the JavaScript minimal so the page remains mostly static and easy to follow

## 8. Current Limitations

The project works for the assignment goals, but there are still some limitations:

- the contact form does not send real messages
- the navigation layout may need more work on smaller screens
- there is no backend integration
- project content is static and must be changed manually in the HTML

## 9. Conclusion

This assignment demonstrates the basics of front-end web development through a personal portfolio website. It combines semantic HTML, custom CSS styling, and small JavaScript interactions in a structured way. Even though the project is simple, it shows the main concepts of building a complete static webpage and organizing a small web project properly.
