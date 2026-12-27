import { NavLink, Outlet } from 'react-router-dom';

import {
  LayoutDashboard,
  Map,
  FolderOpen,
  ListTodo,
  UserRound,
  LogIn,
  Code2,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const menus = [
  { path: '/', label: '대시보드', icon: LayoutDashboard },
  { path: '/roadmap', label: '학습 로드맵', icon: Map },
  { path: '/courses', label: '학습 과정', icon: FolderOpen },
  { path: '/missions', label: '미션 관리', icon: ListTodo },
  { path: '/profile', label: '프로필', icon: UserRound },
  { path: '/login', label: '로그인', icon: LogIn },
];

export default function Layout() {
  const { user } = useAuth();

  const visibleMenus = menus.filter(
    (menu) => !user || menu.path !== '/login'
  );

  return (
    <div className="app-layout">
      <aside className="sidebar">

        <div className="brand">
          <Code2 size={28} />
          <h1>DevRoad</h1>
        </div>

        <nav aria-label="주요 메뉴">
          {visibleMenus.map(({ path, label, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}