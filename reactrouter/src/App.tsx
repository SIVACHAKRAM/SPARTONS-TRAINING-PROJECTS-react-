import './App.css';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import { Outlet } from 'react-router';


// function App() {
// const [activeItem , setActiveItem] = useState()
// const renderComponent =()=>{
//   if(activeItem === "dashboard"){
//     return <Dashboard/>
//   }
// }
//   return (
//     <div className="app">
//       <Header />
//       <Sidebar  activeItem ={activeItem} setActiveItem = {setActiveItem} />

//       <main className="main-content">
//         {renderComponent()}
//       </main>
//     </div>
//   );
// }


const Dashboard = lazy(() => import ('./pages/Dashboard'));
const Products = lazy(() => import ('./pages/Products'));
const Analytics = lazy(() => import ('./pages/Analytics'));
const Reports = lazy(() => import ('./pages/Reports'));
const Notifications = lazy(() => import ('./pages/Notifications'));
const Help = lazy(() => import ('./pages/Help'));




function App() {

  return (
    <div className="app">
      <Header />
      <Sidebar />
      <main className="main-content">
        <Outlet/>
      </main>
    </div>
  );
}


export default App;
