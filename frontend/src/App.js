import './App.css';
import Header from './components/Header';
import AddCourse from './components/Adminn/AddCourse';
import  AllCourses  from './components/user/AllCourses';
import DeleteCourse from './components/Adminn/DeleteCourse';
import ViewCourse from './components/user/ViewCourse';
//import UpdateCourse from './components/UpdateCourse';
import UpdateCourse from './components/Adminn/UpdateCourse';
import Home from './components/Home';
import Switch from './components/Switch';
import Admin from './components/Admin';
import MyEnrollments from './components/MyEnrollments';
import AdminEnrollments from './components/Adminn/AdminEnrollments';
import CourseEnrollmnt from './components/user/Courseenrollmnt';
import Coursedashbord from './components/Coursedashbord';
import AdminallCourses from './components/Adminn/Adminallcourse';
import Adminviewone from './components/Adminn/AdminViewOne';
import Userdashbord from './components/user/Userdashbord';
import Coursecontent from './components/user/Coursecontnt';
import AddContent from './components/Adminn/AddContent';
//import {BrowserRouter as Router, Route} from "react-router-dom"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
//import AddCourse from './components/AddCourse';
import UpdateContent from './components/Adminn/UpdateContent';


function App() {
  return (    
    <Router> 
    <div className="App">  
      <Header/>
      <Routes>
      <Route path="/" element={<Coursedashbord/>} />

        <Route path="/add-course" element={<AddCourse />} />
        <Route path="/delete-course/:id" element={<DeleteCourse/>} />
        <Route path="/view-course/:id" element={<ViewCourse/>} />
        <Route path="/update-course/:id" element={<UpdateCourse />} />
        <Route path="/home" element={<Home />} />
        <Route path="/all-course" element={<AllCourses />} />
        <Route path="/switch" element={<Switch />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/menroll" element={<MyEnrollments />} />
        <Route path="/aenroll" element={<AdminEnrollments />} />
        <Route path="/cenroll/:id" element={<CourseEnrollmnt />} />
        <Route path="/cdashbrd" element={<Coursedashbord />} />
        <Route path="/userdashbord" element={<Userdashbord />} />
        <Route path="/coursecontent/:id" element={<Coursecontent />} />
        <Route path="/conten/:id" element={<AddContent />} />

        <Route path="/updatecontent/:id" element={<UpdateContent />} />


        

        <Route path="/adminallcourse" element={<AdminallCourses />} />
        <Route path="/adminviewone/:id" element={<Adminviewone />} />



      </Routes>


    </div>
    </Router>
  );
}

export default App;
