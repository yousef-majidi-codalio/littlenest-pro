
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Bookings from "./pages/Bookings";
import Allbookings from "./pages/Allbookings";
import Pendingbookings from "./pages/Pendingbookings";
import Bookingscalendar from "./pages/Bookingscalendar";
import Children from "./pages/Children";
import Childrenlist from "./pages/Childrenlist";
import Childprofile from "./pages/Childprofile";
import Parents from "./pages/Parents";
import Parentslist from "./pages/Parentslist";
import Parentprofile from "./pages/Parentprofile";
import Communication from "./pages/Communication";
import Messages from "./pages/Messages";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import Pricingsettings from "./pages/Pricingsettings";
import Staffsettings from "./pages/Staffsettings";
import Generalsettings from "./pages/Generalsettings";
import Help from "./pages/Help";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/bookings" element={<Bookings />} />
      <Route path="/bookings/all" element={<Allbookings />} />
      <Route path="/bookings/pending" element={<Pendingbookings />} />
      <Route path="/bookings/calendar" element={<Bookingscalendar />} />
      <Route path="/children" element={<Children />} />
      <Route path="/children/list" element={<Childrenlist />} />
      <Route path="/children/profile/:id" element={<Childprofile />} />
      <Route path="/parents" element={<Parents />} />
      <Route path="/parents/list" element={<Parentslist />} />
      <Route path="/parents/profile/:id" element={<Parentprofile />} />
      <Route path="/communication" element={<Communication />} />
      <Route path="/messages" element={<Messages />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/settings/pricing" element={<Pricingsettings />} />
      <Route path="/settings/staff" element={<Staffsettings />} />
      <Route path="/settings/general" element={<Generalsettings />} />
      <Route path="/help" element={<Help />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
