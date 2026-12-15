
# My Student Portal

CSIT248 - Web Technologies
Lab 6 - JavaScript Challenge

## Student Information

- Name: Komronbek Rustamov
- Enrolment number: A85204925063

## Personal Values

| Variable | Description | Value |
|----------|-------------|-------|
| P | Minimum password length | 9 |
| M | Maximum name length | 25 |
| S | Number of students | 5 |
| K | My marks | 56 |
| T | Passing mark | 43 |
| C | Accent colour | royalblue |

## About the Project

This is a simple student portal made using HTML, CSS and JavaScript.
The website has two pages: a student registration page and a marks board.

## Features

- Student registration
- Form validation
- Password confirmation
- Name character counter
- City selection
- Registration confirmation
- Loading student data from a JSON file
- Automatic grade calculation
- Sorting by name and marks
- Responsive layout

## Project Files

- index.html - Student registration page
- board.html - Student marks board
- app.js - JavaScript functions and events
- style.css - Website styling
- students.json - Student data and marks
- README.md - Project documentation

## Technologies Used

- HTML
- CSS
- JavaScript
- JSON
- Git and GitHub

## Grading System

| Marks | Grade |
|-------|-------|
| 0-42 | Fail |
| 43-74 | Pass |
| 75-100 | Distinction |

## How to Run

Start a local server using:

    python -m http.server 8000

Open http://localhost:8000 in your browser.

## GitHub Pages

https://kamronr7.github.io/csit248-portal-5063/

## Reflection

One issue with the character counter was that it used the keyup event, which does not detect pasting with the mouse.
After reviewing the JavaScript, I found that adding an input event listener would solve this problem.
If I had another hour, I would add a search option to find students by name.
