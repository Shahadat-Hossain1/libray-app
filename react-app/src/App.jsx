import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';
import BooksPage from './pages/BooksPage';
import BookDetailPage from './pages/BookDetailPage';
import SubjectsPage from './pages/SubjectsPage';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        index: true,
        element: <Navigate to="/books" replace />,
      },
      {
        path: "books",
        element: <BooksPage />,
      },
      {
        path: "book/:id",
        element: <BookDetailPage />,
      },
      {
        path: "subjects",
        element: <SubjectsPage />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
