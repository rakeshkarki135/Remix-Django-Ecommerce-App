import Navbar from "~/features/commonComponents/Navbar";
import Footer from "~/features/commonComponents/Footer";
import { Outlet } from "react-router";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="grow overflow-y-auto">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
