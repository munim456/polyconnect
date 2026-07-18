import { Outlet } from "react-router";
import { TopNav } from "../components/shared";

export function Layout() {
  return (
    <div style={{ minHeight: "100vh", background: "#F5F1EA", fontFamily: "'Source Sans 3', sans-serif" }}>
      <TopNav />
      <Outlet />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@400;600;700&family=Source+Sans+3:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        button, input, select, textarea { font-family: inherit; }
        input:focus, select:focus, textarea:focus { outline: 2px solid #1B3558; outline-offset: 1px; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #C7BEAE; border-radius: 4px; }
      `}</style>
    </div>
  );
}
