# Quiz Application - Development Report

## 1. Objective
The goal of this project was to create a functional quiz game where users can choose a category, answer questions, and see their final score.

## 2. Technical Summary
- **Backend**: Django (standard implementation)
- **Frontend**: React (SPA)
- **API**: JSON based
- **Database**: SQLite3

## 3. Implementation Steps

### Backend Development
- Set up a Django project and a quiz application.
- Created database models for categories, questions, and choices.
- Implemented views to provide quiz data and calculate scores.
- Added a command to load sample quiz data into the database.

### Frontend Development
- Created a React application using Vite.
- Built a single-page interface that changes views based on user progress.
- Connected to the backend API using Axios.
- Styled the application with simple, clean CSS.

## 4. How to Run

### Backend
1. Go to the root directory.
2. Activate the environment: `.\venv\Scripts\Activate.ps1`.
3. Start the server: `python manage.py runserver`.

### Frontend
1. Go to the `frontend` directory.
2. If first time: `npm install`.
3. Start the app: `npm run dev`.

## 5. Conclusion
The application successfully allows users to take quizzes across multiple categories with a smooth, single-page experience. The backend handles the logic and data storage, while the frontend provides a clear and simple interface for the user.
