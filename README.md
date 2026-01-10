### 📇 React Contact List

DEMO: https://ironcontactsmod2.netlify.app

## 🧠 Overview

In this exercise you will build a Contact List application using React, progressively improving it through multiple iterations.
You will practice:

- React Router configuration
- Component composition
- HTTP requests (GET, POST, DELETE) with axios
- Authentication flow (login & register) and React contexts
- Private Routes
- Data manipulation (favorites, sorting)

## 📡 API Information

You will work with the following API endpoint:

https://mycontactslabs.org/api/v1/contacts


This API allows:

- Fetching contacts: `GET https://mycontactslabs.org/api/v1/contacts`
- Creating new contacts: `POST https://mycontactslabs.org/api/v1/contacts`
- Deleting contacts: `DELETE https://mycontactslabs.org/api/v1/contacts/:id`


## 🔁 Iteration 1 – Project Setup & Routing

Set up the basic structure of the application with routing and a home page.

- Configure React Router DOM
- Create a page layout component
- Implement a Home page with a Jumbotron with title, subtitle and background image

The home page should initially be empty except for layout and UI elements

## 🔁 Iteration 2 – Contact List & Fetching Data
Display a list of contacts fetched from the API.

- Create a ContactList component
- Create a ContactItem component
- Fetch contacts from with a contacts-service: GET https://mycontactslabs.org/api/v1/contacts
- Display for each contact:
  - Avatar
  - First name & last name

## 🔁 Iteration 3 – Contact Details Accordion
Improve the ContactItem by showing additional information.

- Enhance ContactItem with an Accordion component
- Display additional contact data such as:
  - Email
  - Categories (work, university, friends, etc.)
  - Date of birth


## 🔁 Iteration 4 – Authentication (Register & Login)
Protect access to the application using authentication.

- Register page
- Login page
- Store authentication state in the AuthContext
- Protect routes so that:
  - The Home page is only accessible to logged-in users
  - All logged-in users can see the same contact list

> Expand the api mock adding the new /users & /auth endpoints for register & login process


## 🔁 Iteration 5 – Delete Contacts
Allow users to remove contacts from the list.

- Add a Delete button to each contact
- Perform a DELETE HTTP request to the API
- Update the UI after deletion

## 🔁 Iteration 6 – Add New Contacts
Allow users to create new contacts.

- Create a ContactForm component and render it at /create-contact page 
- Include form fields for:
  - Name
  - Last name
  - Email
  - Categories (react-select)
  - Date of birth
- Perform a POST request to: https://mycontactslabs.org/api/v1/contacts
- Navigate to the contact list after submission


## 🔁 Iteration 7 – Favorite Contacts

Mark contacts as favorites and prioritize them in the list.

- Allow users to mark/unmark contacts as favorites
- Favorite contacts should appear at the top of the list

## 🌟 Bonus Challenges

- Search contacts by name
- Filter contacts by category
