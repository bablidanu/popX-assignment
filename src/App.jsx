import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Landing from "./assets/pages/Landing";
import SignUp from "./assets/pages/SignUp";
import SignIn from "./assets/pages/SignIn";
import Profile from "./assets/pages/Profile";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
