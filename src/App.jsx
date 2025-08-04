import { Route, Routes } from "react-router-dom"
import Navbar from "./Components/Navbar"
import Parents from "./Pages/Parent/Parents"
import Kids from "./Pages/Kids/Kids"
import Students from "./Pages/Students/Students"
import Professionals from "./Pages/Professionals/Professionals"
import Tutors from "./Pages/Tutors/Tutors"
import Home from "./Pages/Home/Home"

function App() {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Parents />} />
        <Route path="/Kids" element={<Kids />} />
        <Route path="/Students" element={<Students />} />
        <Route path="/Professionals" element={<Professionals />} />
        <Route path="/Tutors" element={<Tutors />} />
      </Routes>

    </>
  )
}

export default App
