import {Routes,Route} from "react-router";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Navbar from "./components/Layout/Navbar/Navbar.jsx";
import Footer from "./components/Layout/Footer/Footer.jsx";
import GalleryPage from "./pages/Gallery/GalleryPage.jsx";
import Register from "./pages/Auth/Register.jsx";
import {Toaster} from "react-hot-toast";
import Login from "./pages/Auth/Login.jsx";
import AllDoctors from "./pages/Doctors/AllDoctors.jsx";
import Appointments from "./pages/Doctors/Appointments.jsx";
import UserProfile from "./pages/User/UserProfile.jsx";
import MyAppointments from "./pages/User/MyAppointments.jsx";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { reset } from "./redux/slice/authSlice.js";
import { getLoginUserDetails } from "./redux/actions/authActions.js";
//import AppointmentDetails from "./pages/User/AppointmentDetails.jsx";
import ResetPassword from "./pages/User/ResetPassword.jsx";

function App() {
  const dispatch = useDispatch()

 useEffect(()=>{
         dispatch(reset())
         const localData = localStorage.getItem('appData');
             const appData = JSON.parse(localData);
             if(appData){
                 const id= appData?.user?._id 
                 dispatch(getLoginUserDetails(id))
             }
     },[dispatch])

  return (
    <>
      <Navbar />
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/doctors" element={<AllDoctors />} />
        <Route path="/doctors/:id" element={<Appointments />} />
        <Route path="/user/profile" element={<UserProfile />} />
        <Route path="/user/appointments" element={<MyAppointments />} />
        {/* <Route path="/user/appointment/:id" element={<AppointmentDetails />} /> */}
        <Route path="/user/reset-password/:id" element={<ResetPassword />} />
        
      </Routes>
      <Footer />
    </>
  );
}

export default App;
