import { createBrowserRouter } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import UserPages from "./pages/UserPage";
import Reports from "./pages/Reports";
import Products from "./pages/Products";
import Settings from "./pages/Settings";
import App from "./App";
import Analytics from "./pages/Analytics";
import Notifications from "./pages/Notifications";
import Help from "./pages/Help";
import ErrorComponent from "./pages/ErrorComponent";


export const router = createBrowserRouter(
    [{
        path: '/',
        element:<App/>,
        errorElement:<ErrorComponent/>,
        lazy:async()=>{
            const {default:Component}  = await import('./pages/Dashboard');
            return {Component};
        },
        errorElement :<div>Error:page not found </div>,
    },
    {
        path:'dashboard/:id',
        lazy:async () => {
            const {default:Component} = await import ('./pages/Dashboard');
            return {Component};
        },
        errorElement:<div>Error: Page not found </div>,
    },
    {
        path:'users',
        lazy:async () =>{
            const {default :Component} = await import ('./pages/Users'),
            return {Component};
        }
    }
    
        children:[
            {
                index:true,
                element:<Dashboard/>,
                
            },
            {
                path:'dashboard',
                element:<Dashboard/>,
            },
            {
                index:true,
                element:<Users/>
            },
            {
                path:"users",
                element:<Users/>
            },
             {
                path:'users/:id',
                element:<UserPages/>,
            },
             {
                path:'Reports',
                element:<Reports/>,
            },
            {
                path:'Products',
                element:<Products/>,
            },
             {
                path:'settings',
                element:<Settings/>,
            },
             {
                path:'analytics',
                element:<Analytics/>,
            },
             {
                path:'notifications',
                element:<Notifications/>,
            },
            {
                path:'help',
                element:<Help/>
            }

        ]}


     
    
])