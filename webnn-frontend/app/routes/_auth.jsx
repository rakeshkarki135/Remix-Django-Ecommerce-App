import { Navigate, Outlet } from "react-router";

const isAuthenticated = () => !!localStorage.getItem("access");

export default function AuthLayout({ redirectTo = "/login" }) {
  return isAuthenticated() ? <Outlet /> : <Navigate to={redirectTo} replace />;
}
