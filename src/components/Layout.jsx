import { Camera, Heart, Images, UserPlus, Users } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/profile", label: "Profile", icon: UserPlus },
  { to: "/discover", label: "Discover", icon: Images },
  { to: "/profiles", label: "Users", icon: Users },
  { to: "/liked", label: "Liked", icon: Heart },
];

export default function Layout({ children }) {
  return (
    <div className="page-shell">
      <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-zinc-900 text-white">
              <Camera size={20} />
            </span>
            <div>
              <p className="text-base font-bold text-zinc-950">Photo Slider</p>
              <p className="text-xs text-zinc-500">Local profile gallery</p>
            </div>
          </div>

          <nav className="grid w-full grid-cols-4 gap-1 sm:w-auto sm:flex sm:gap-2">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  [
                    "inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-2 text-xs font-semibold transition sm:gap-2 sm:px-3 sm:text-sm",
                    isActive
                      ? "bg-zinc-900 text-white"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950",
                  ].join(" ")
                }
              >
                <Icon size={17} />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8">{children}</main>
    </div>
  );
}
