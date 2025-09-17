import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css'
import App from './App.jsx'
import JobForm from './JobForm.jsx';
import { JobProvider } from './JobContext.jsx';

const router = createBrowserRouter([{
    path: "/", element: <App/>},
{   path: "/add-job", element:<JobForm/>
}]);
createRoot(document.getElementById('root')).render(
<JobProvider>
    <RouterProvider router = {router}/>
</JobProvider>
);

