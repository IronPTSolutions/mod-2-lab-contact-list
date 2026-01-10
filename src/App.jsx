import { Route, Routes } from "react-router";
import { HomePage } from "./pages";
import Navbar from "./components/ui/navbar/navbar";

function App() {
  return (
    <>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </>
  )
}

export default App;
