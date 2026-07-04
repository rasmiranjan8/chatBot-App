import Sidebar from "./Sidebar";

function MainLayout({ children }) {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 overflow-hidden">{children}</main>
    </div>
  );
}

export default MainLayout;
