import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
import './index.css'
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Main from './Components/Main';
import Phones from './Components/Phones';
import Loading from './Components/Loading';
import Phone from './Components/Phone';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Main,
    children: [
      {
        path: "/phones",
        Component: Phones,
        loader: () => fetch('http://localhost:5000/phones'),
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
        path: '/phone/:id',
        Component: Phone,
        loader: ({params}) => fetch(`http://localhost:5000/phones/${params.id}`)
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
