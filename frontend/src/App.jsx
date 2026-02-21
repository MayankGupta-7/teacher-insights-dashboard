import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Student";
import Attendance from "./pages/Attendance";
import Assignments from "./pages/Assignments";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/assignments" element={<Assignments />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
