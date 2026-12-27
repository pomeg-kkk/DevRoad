import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';

import Layout from './components/Layout';
import Home from './pages/Home';

import {
  Roadmap,
  Courses,
  Missions,
  MissionDetail,
  MissionCreate,
  MissionEdit,
  Login,
  Profile,
  NotFound,
} from './pages/RoutePages';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />

          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/courses" element={<Courses />} />

          <Route path="/missions" element={<Missions />} />
          <Route path="/missions/new" element={<MissionCreate />} />
          <Route path="/missions/:id" element={<MissionDetail />} />
          <Route path="/missions/:id/edit" element={<MissionEdit />} />

          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}