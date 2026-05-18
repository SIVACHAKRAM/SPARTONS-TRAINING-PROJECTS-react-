import { createBrowserRouter } from "react-router-dom";
import App from "../App";

// Student pages
import Home from "../pages/Home";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Exams from "../pages/Exams";
import Instructions from "../pages/Instructions";
import Attempt from "../pages/Attempt";
import Result from "../pages/Result";
import Review from "../pages/Review";

// Teacher pages
import TeacherLogin from "../pages/teacher/TeacherLogin";
import CreateExam from "../pages/teacher/CreateExam";
import AddQuestions from "../pages/teacher/AddQuestions";

/**
 * Central routing configuration for the application
 * Uses App component as a layout route and renders pages via <Outlet />
 */
export const router = createBrowserRouter([
  {
    // Root route using App as the layout component
    path: "/",
    element: <App />,

    // Child routes rendered inside App's <Outlet />
    children: [
      // Default home page
      { index: true, element: <Home /> },

      // Authentication routes
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },

      // Student exam flow routes
      { path: "exams", element: <Exams /> },
      
      // Instructions page uses attemptId to load exam-specific details
      { path: "instructions/:attemptId", element: <Instructions /> },

      // Exam attempt page for answering questions
      { path: "attempt/:attemptId", element: <Attempt /> },

      // Result page for a specific exam attempt
      { path: "result/:attemptId", element: <Result /> },

      // Review page to view submitted answers
      { path: "review/:attemptId", element: <Review /> },


      // Teacher authentication
      { path: "teacher/login", element: <TeacherLogin /> },

      // Teacher exam management routes
      { path: "teacher/create-exam", element: <CreateExam /> },
      { path: "teacher/add-questions", element: <AddQuestions /> }

    ]
  }
]);
