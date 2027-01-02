# TaskFlow - Personal Task Manager

## Project Overview

TaskFlow is a responsive single page application developed using React and TypeScript.

It is designed to help users manage their daily tasks efficiently by allowing them to create, view, update and delete tasks through a simple and user friendly interface.

The application provides task organisation, progress tracking and task management features.


## Technologies 

- React
- TypeScript
- Vite
- React Router
- Zustand
- Vitest
- CSS
- React Testing Library
- Github Pages


## Installation

Follow these steps to install and run the project locally.

**1. Clone the repository.**

```bash
git clone https://github.com/rakshithavishwajith/Advanced-Client-Side-CW.git
```

**2. Navigate to the project directory.**

```bash
cd Advanced-Client-Side-CW/taskflow
```

**3. Install the project dependencies.**

```bash
npm install
```

**4. Start the development server.**

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the application.


## Demo Login

The following demonstration credentials can be used to access the application.

- **Username:** student
- **Password:** student123

These credentials are provided for demonstration purposes only.


## Implemented Features

- Task creation, reading, updating and deletion.
- Form validation.
- Dynamic dashboard statistics.
- Task searching, filtering and sorting.
- Browser storage persistence.
- Navigation using React Router
- Simulated user authentication.
- Protected routes and logout functionality.
- Global state management using Zustand.
- Responsive user interface.
- Automated testing.


## JSON Data Structure

TaskFlow uses JSON compatible objects to represent and manage task information.

Each task contains properties that describe the task details, priority and current status.

A representative JSON record is shown below.

```json
{
  "id": "1",
  "title": "Complete Coursework",
  "description": "Finish the TaskFlow project",
  "priority": "High",
  "status": "Pending"
}
```

**Task Properties:**

- **id:** A uniue identifier assigned to each task.
- **title:** The name or title of the task.
- **description:** Additional information about the task.
- **priority:** The importance level of the task.
- **status:** The current progress status of the task.


## State Management

TaskFlow uses React useState and Zustand for state management.

**Local State Management using useState**

React useState is used to manage component level state. It handles information such as form input values and temporary user interface changes within individual components.

**Global State Management using Zustand**

Zustand is used to manage shared application state. It allows different components and pages to access and update task information without passing props through multiple component levels.

This approach helps organise appliaction state and makes task management easier across different pages.


## Testing

Vitest and React Testing Library are used for automated testing. 

To execute the automated tests, run the following command:

```bash
npm test
```

The test results are displayed in the terminal.


## Production Build

To generate an optimised production build, run:

```bash
npm run build
```

The generated production files are stored inside the dist directory.


## Screenshots

The following screenshots demonstrate the main interfaces and functionality of the TaskFlow application.

### Login Page 

![Login Page](screenshots/login.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Task Management

![Task List](screenshots/tasks.png)

### Task Form

![Task Form](screenshots/task-form.png)


## Deployment

TaskFlow is deployed using Github pages.

**Live Application:**

https://rakshithavishwajith.github.io/Advanced-Client-Side-CW/

**Github Repository:**

https://github.com/rakshithavishwajith/Advanced-Client-Side-CW


## Security Limitations

TaskFlow uses simulated authentication for demonstration purposes. It does not use a real backend authentication service or database.

Authentication information and application data are handled within the browser. Browser storage such as LocalStorage is not secure for storing sensitive information because users can access and modify data stored in their browsers.

Therefore, this application is intended for educational and demonstration purposes rather than production use.

A real world application would reuire secure server side authentication, appropiate session management and backend authorisation.


## Reflection

For this coursework, I created TaskFlow, a web application to assist with various aspects of task management. It was implemented using React, TypeScript and Vite. Users can add, edit and delete tasks, set each task's status and priority, and search, filter and sort the task dashboard to display some task related statistics. Task data is saved to, and retrieved from the browser's storage so is not lost when the page is reloaded.

While working on this project i encountered, and eventually overcame, many obstacles. Initially I had trouble understanding some concepts related to React components and how changes to a component's state affect the UI. I broke the implementation down in to smaller peices to better understand, and incorparate in to my code, the React features I was using problems initially getting project to deploy to Github page. In the process of resolving these issues, I have improved my troubleshoot skills.

Overall, I think I have come a long way in my ability to develop applications using React and TypeScript as a result of this project. I have also gained experience with many other aspects of the software development process, including writing and running tests with Vitest and React testing library, using Git and Github to manage my source code and deploying a web application to Github pages.

If I had more time, I would add a backend and database to this application, implement better user authentication and make many other improvements and additions to the user interface to include some form of reminders and notigications to users regarding tasks' due dates and provide more useful information on the dashboard.

While working on this project, I used ChatGPT to explain to me many aspects of React, TypeScript and CSS to help with implementing and troubleshooting the code I was writting. Using ChatGPT in this manner was very beneficail to me in increasing my knowledge and comfort level with front end development.

I store the authentication token in the browser's sessionStorage. Using sessionStorage the token is available for the duration the browser tab is open, and is removed when the tab is closed. For the purposes of this assignment this is adequate to demonstrate some authentication mechanisms. However, since the token is still accesible to JavaScript running in the page, it could be compromised by an attacker using cross site scripting to execute malicious script in the page. Also, as implemented here using hard coded test users and tokens are obviously unacceptable for use in a production environment. In that case tokens should be created and validated by the server and set in HttpOnly, secure, sameSite cookies.


## AI Use Declaration

I acknowledge that I used ChatGPT as an assistance tool during the development of my Taskflow Personal Task Management application.

ChatGPT was used to :

- Uderstand React, TypeScript and CSS concepts.
- Receive step by step explanations of programming syntax and implementation.
- Identify and troubleshoot coding errors.
- Understand state management, routing, authentication and browser storage.
- Improve the appication's user interface and styling.
- Understand testing procedures and Github pages deployment.

I used AI assistance as a supporting learning resource rather than relying on it to complete the entire coursework. I reviewed the suggestions, implemented changes and tested the application and worked to understand the functionality of the code.
