import { Link, NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "首頁", end: true },
  { to: "/tickets", label: "購票" },
  { to: "/register", label: "博物資訊卡註冊" },
  { to: "/demo", label: "地區驗證示例" },
  { to: "/", label: "參觀資訊" },
  { to: "/", label: "關於我們" },
];

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 shadow-lg z-50   bg-white  ">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between ">
        <div className="text-2xl font-bold text-black  ">MuseGo!</div>

        <nav aria-label="主選單" className="hidden md:flex gap-3 font-bold">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className="relative px-2 py-1 text-sm tracking-wide font-bold text-slate-600 hover:text-slate-800 transition-colors duration-200 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:rounded-full after:bg-gradient-to-r after:from-blue-500 after:to-indigo-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex gap-3">
          <button className="bg-[#4D321D] rounded-lg px-4 py-2 hover:bg-[#3d2818] transition-colors">
            <Link to="/register" className="text-white font-bold">
              博物資訊卡註冊
            </Link>
          </button>
          <button className="bg-black rounded-lg px-4 py-2 hover:bg-gray-800 transition-colors">
            <Link to="/tickets" className="text-white font-bold">
              立即購票
            </Link>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
