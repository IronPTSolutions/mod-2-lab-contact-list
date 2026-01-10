import { Route, Routes } from "react-router";
import { HomePage, LoginPage, RegisterPage } from "./pages";
import { Navbar } from "./components/ui";
import { PrivateRoute } from "./guards";

function App() {
  return (
    <>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<PrivateRoute><HomePage /></PrivateRoute>} />

        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />

      </Routes>
    </>
  )
}

export default App;
