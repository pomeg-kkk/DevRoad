import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Profile from './pages/Profile';

import {
  Roadmap,
  Courses,
  Missions,
  MissionDetail,
  MissionCreate,
  MissionEdit,
  NotFound,
} from './pages/RoutePages';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>

            <Route path="/login" element={<Login />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<Home />} />

              <Route path="/roadmap" element={<Roadmap />} />
              <Route path="/courses" element={<Courses />} />

              <Route path="/missions" element={<Missions />} />
              <Route path="/missions/new" element={<MissionCreate />} />

              <Route
                path="/missions/:id"
                element={<MissionDetail />}
              />

              <Route
                path="/missions/:id/edit"
                element={<MissionEdit />}
              />

              <Route path="/profile" element={<Profile />} />
            </Route>

            <Route path="*" element={<NotFound />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}