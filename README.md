# To-Do List App

A simple To-Do List application built with React JS, Redux Saga, and Tailwind CSS.

## Screenshot App

![To-Do List App](screenshot.png)
- **Link Preview:** https://fahmi-dot-simple-todo-list.vercel.app

## Features

- **CRUD Operations:** Add, edit, delete, and mark tasks as complete.
- **Advanced Filtering:** Filter tasks by status (All, Active, Completed) and by category.
- **Search:** Quickly find tasks with a real-time search bar.
- **Weather Widget:** Displays the current weather for a selected city.
- **Responsive Design:** Works seamlessly on desktop and mobile devices.
- **Drag & Drop:** Easily reorder tasks by dragging them. (*Still on development*)

## Tech Stack

- **Frontend:** [React](https://reactjs.org/) (with Vite)
- **State Management:** [Redux](https://redux.js.org/) with [Redux Saga](https://redux-saga.js.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Drag & Drop:** [@hello-pangea/dnd](https://github.com/hello-pangea/dnd)

## Setup and Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/fahmi-dot/simple-todo-list.git
    cd todo-list
    ```

2.  **Install dependencies:**
    ```bash
    pnpm install
    ```

3.  **Set up environment variables:**
    -   Create a `.env` file in the root directory by copying `.env.example`.
    -   Add your [OpenWeatherMap](https://openweathermap.org/api) API key to the `.env` file.
    ```
    VITE_OPENWEATHER_API_KEY=your_api_key_here
    ```

4.  **Run the development server:**
    ```bash
    pnpm dev
    ```

The application will be available at `http://localhost:5173`.
