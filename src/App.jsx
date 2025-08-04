import { BrowserRouter,Route,Routes} from "react-router-dom";
import './App.css';
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Vans from "./pages/Vans";
import VansDetail from "./pages/VansDetail";
import HostLayout from "./Host/HostLayout";
import HostVanDetails from "./Host/HostVanDetails";
import HostVans from './Host/HostVans';
import Income from "./Host/Income";
import Review from "./Host/Review";
import Dashboard from "./Host/Dashboard";
import { ToastContainer } from "react-toastify";

export default function App() {
  return(
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="vans" element={<Vans />} />
          <Route path="vans/:id" element={<VansDetail />}  />
        

        <Route path="host" element={<HostLayout />}>
          <Route index element={<Dashboard />}  />
          <Route path="income" element={<Income />}  />
          <Route path="review" element={<Review />}  />
          <Route path="vans" element={<HostVans />} />
          <Route path="vans/:id" element={<HostVanDetails />}/>
        </Route>
      </Route>
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  )
}
