import { RotateCcw } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { logout as logoutAction } from "../store/slices/authSlice";

export default function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  /* ---------- AUTH STATE (REDUX) ---------- */
  const { user, loading } = useSelector((state) => state.auth);

  if (loading) return null;

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="w-full px-4 pt-4">
        <div
          className="
            w-full
            grid grid-cols-3
            items-center
            px-5 py-2
            rounded-xl
            bg-glass backdrop-blur-xl
            border border-glassBorder
            shadow-lg
          "
        >
          {/* 🟦 LEFT — APP ICON */}
          <div className="flex items-center">
            <button
              onClick={() => navigate(user ? "/" : "/login")}
              title="Home"
              className="
                w-10 h-10
                rounded-xl
                bg-primary
                text-black
                flex items-center justify-center
                font-bold text-lg
                hover:opacity-90
                transition
              "
            >
              A
            </button>
          </div>

          {/* 🟨 CENTER — ROUTES */}
          <div className="flex justify-center gap-4">
            {user &&
              [
                { name: "Log Interaction", path: "/" },
                { name: "Edit Interaction", path: "/edit" },
                { name: "QMS", path: "/qms" },
              ].map((route) => (
                <NavLink
                  key={route.path}
                  to={route.path}
                  className={({ isActive }) =>
                    `
                    px-4 py-2 rounded-xl text-sm transition
                    ${
                      isActive
                        ? "bg-white/15 text-primary"
                        : "text-white hover:bg-white/10"
                    }
                    `
                  }
                >
                  {route.name}
                </NavLink>
              ))}
          </div>

          {/* 🟥 RIGHT — AUTH */}
          <div className="flex justify-end items-center gap-4">
            {user ? (
              <>
                {/* RESET SESSION */}
                <button
                  title="Reset session"
                  onClick={() => navigate(0)}
                  className="p-2 rounded-xl hover:bg-white/10 transition"
                >
                  <RotateCcw size={18} />
                </button>

                {/* USER AVATAR / LOGOUT */}
                <button
                  onClick={() => dispatch(logoutAction())}
                  title="Logout"
                  className="
                    w-10 h-10
                    rounded-full
                    bg-primary
                    text-black
                    flex items-center justify-center
                    font-semibold
                    hover:opacity-90
                    transition
                  "
                >
                  {user.username?.[0]?.toUpperCase() || "U"}
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate("/login")}
                  className="text-sm hover:text-primary transition"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate("/signup")}
                  className="text-sm hover:text-primary transition"
                >
                  Signup
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
