import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

import {
  Code2,
  LayoutDashboard,
  Map,
  FolderOpen,
  ListTodo,
  UserRound,
  LogIn,
  Menu,
  X,
} from "lucide-react";

import { useAuth } from "../context/authState";
import ThemeToggle from "./ThemeToggle";

const menus = [
  {
    path: "/",
    label: "대시보드",
    icon: LayoutDashboard,
  },
  {
    path: "/roadmap",
    label: "학습 로드맵",
    icon: Map,
  },
  {
    path: "/courses",
    label: "학습 과정",
    icon: FolderOpen,
  },
  {
    path: "/missions",
    label: "미션 관리",
    icon: ListTodo,
  },
  {
    path: "/profile",
    label: "프로필",
    icon: UserRound,
  },
  {
    path: "/login",
    label: "로그인",
    icon: LogIn,
  },
];

export default function Layout() {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleMenus = menus.filter(
    (menu) => !(menu.path === "/login" && user)
  );

  return (
    <div className="app-layout">
      <aside className="sidebar">

        <div className="sidebar-header">
          <div className="brand">
            <Code2 size={26} />
            <span>DevRoad</span>
          </div>

          {/* 모바일 메뉴 버튼 */}
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={menuOpen}
            aria-controls="sidebar-navigation"
          >
            {menuOpen ? (
              <X size={26} />
            ) : (
              <Menu size={26} />
            )}
          </button>
        </div>

        {/* 네비게이션 */}
        <div
          id="sidebar-navigation"
          className={`sidebar-navigation ${
            menuOpen ? "is-open" : ""
          }`}
        >
          <nav>
            {visibleMenus.map(
              ({ path, label, icon: Icon }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={20} />
                  <span>{label}</span>
                </NavLink>
              )
            )}
          </nav>

          <ThemeToggle />
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}