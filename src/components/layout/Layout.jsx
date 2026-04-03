import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-transparent">

      <Sidebar />

      <div className="flex-1 flex flex-col bg-transparent">

        <div className="bg-gray-900 border-b border-gray-800">
          <Navbar />
        </div>

        <main className="p-6 bg-transparent">
          {children}
        </main>

      </div>
    </div>
  );
};

export default Layout;