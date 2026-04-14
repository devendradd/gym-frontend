import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import AddMember from "./pages/AddMember";
import ViewMembers from "./pages/ViewMember";
import UpdateMember from "./pages/UpdateMember";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<AddMember />} />
        <Route path="/view" element={<ViewMembers />} />
        <Route path="/update/:id" element={<UpdateMember />} />
      </Routes>
    </Router>
  );
}
export default App;