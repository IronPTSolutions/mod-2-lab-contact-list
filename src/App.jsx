import { Route, Routes } from "react-router";
import { CreateContactPage, HomePage, LoginPage, RegisterPage } from "./pages";
import { Navbar } from "./components/ui";
import { PrivateRoute } from "./guards";

function App() {
  return (
    <>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<PrivateRoute><HomePage /></PrivateRoute>} />

        <Route path="/create-contact" element={<PrivateRoute><CreateContactPage /></PrivateRoute>} />

        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />

      </Routes>
    </>
  )
}

export default App;
