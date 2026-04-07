import ForgotPassword from "./pages/ForgotPassword";
import Homepage from "./pages/Homepage"
import Login from "./pages/Login"
import Register from "./pages/Register"
import { ToastContainer } from 'react-toastify';

const App = () => {

  return (
    <>
      <Register />
      <ToastContainer/>
    </>

    // <Login />
    // <Homepage />
  )
}

export default App