// src/router.jsx
import { createBrowserRouter } from 'react-router-dom';


// Import route components
import Root from './routes/root';




// Create and export the router
const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'contact',
        element: <ContactPage />,
      },
      {
        path: 'editor',
        element: <EditorPage />,
      },
      {
        path: 'products',
        element: <ProductsPage />,
        loader: productsLoader,
      },
      {
        path: 'products/:productId',
        element: <ProductDetail />,
        loader: productDetailLoader,
      },
      {
        path: 'frames',
        element: <FramesPage />,
      },
      {
        path: 'frames/:frameId',
        element: <FrameDetailPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]);

export default router;