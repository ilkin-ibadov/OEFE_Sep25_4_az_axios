import "./locales/i18n"
import ForgotPassword from "./pages/ForgotPassword";
import Homepage from "./pages/Homepage"
import Login from "./pages/Login"
import Register from "./pages/Register"
import { ToastContainer } from 'react-toastify';
import { useThemeStore } from "./stores/themeStore";
import { Routes, Route, useNavigate } from "react-router";
import NotFound from "./pages/NotFound";
import { useAuthStore } from "./stores/authStore";
import { useEffect } from "react";
import ProductDetails from "./pages/ProductDetails";

const App = () => {
  const navigate = useNavigate();
  const { isDarkmodeOn } = useThemeStore()
  const { accessToken } = useAuthStore()

  useEffect(() => {
    if (!accessToken) {
      navigate('/login')
    }
  }, [])

  return (
    <>
      <div className={`w-full h-full transition-all duration-200 ${isDarkmodeOn ? "bg-slate-900 text-white" : "bg-white text-black"}`}>
        <Routes>
          <Route path="*" element={<NotFound />} />
          {accessToken && <>
            <Route path="/" element={<Homepage />} />
            <Route path="/details/:productId" element={<ProductDetails />} />
          </>}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Routes>
      </div>
      <ToastContainer />
    </>
  )
}

export default App