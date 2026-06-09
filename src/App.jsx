import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import DiscoverPage from "./pages/DiscoverPage.jsx";
import LikedPage from "./pages/LikedPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import ProfilesPage from "./pages/ProfilesPage.jsx";
import { ensureSeedProfiles } from "./utils/storage.js";

export default function App() {
  ensureSeedProfiles();

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/profile" replace />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/profiles" element={<ProfilesPage />} />
        <Route path="/liked" element={<LikedPage />} />
      </Routes>
    </Layout>
  );
}
