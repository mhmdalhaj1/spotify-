import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import Home from "./pages/Home";
import ScreenPage from "./pages/ScreenPage";

function App() {
  return (
    <div className="app">
      <Sidebar />

      <div className="page-area">
        <TopBar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/search"
            element={<ScreenPage title="Search" />}
          />

          <Route
            path="/library"
            element={<ScreenPage title="Your Library" />}
          />

          <Route
            path="/create-playlist"
            element={<ScreenPage title="Create Playlist" />}
          />

          <Route
            path="/liked-songs"
            element={<ScreenPage title="Liked Songs" />}
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;