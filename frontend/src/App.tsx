import { Routes, Route } from "react-router-dom";
import { Layout } from "./pages/Layout";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Jobs } from "./pages/Jobs";
import { JobDetails } from "./pages/JobDetails";
import { About } from "./pages/About";
import { Legal } from "./pages/Legal";
import { Profile } from "./pages/Profile";
import { ApplicantDashboard } from "./pages/ApplicantDashboard";
import { HRDashboard } from "./pages/HRDashboard";
import { ProtectedRoute } from "./routes/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/legal" element={<Legal />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={['applicant']} />}>
        <Route element={<Layout />}>
          <Route path="/app" element={<ApplicantDashboard />} />
          <Route path="/app/*" element={<ApplicantDashboard />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={['hr']} />}>
        <Route element={<Layout />}>
          <Route path="/hr" element={<HRDashboard />} />
          <Route path="/hr/*" element={<HRDashboard />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
