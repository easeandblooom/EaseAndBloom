import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Snowfall } from "./components/Christmas";
import Layout from "./components/site/Layout";
import BigSisterForm from "./pages/BigSisterForm";
import BigSisterRules from "./pages/BigSisterRules";
import Donate from "./pages/Donate";
import GetInvolved from "./pages/GetInvolved";
import HomePage from "./pages/HomePage";
import Impact from "./pages/Impact";
import OurStory from "./pages/OurStory";
import VolunteerForm from "./pages/VolunteerForm";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/get-involved/big-sister" element={<BigSisterForm />} />
          <Route path="/get-involved/big-sister-rules" element={<BigSisterRules />} />
          <Route path="/get-involved/volunteer" element={<VolunteerForm />} />
        </Route>
        {/* Old links (/blog, /blog/..., /share-story, /waitlist) and mistyped addresses go home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Snowfall />
    </BrowserRouter>
  );
}
