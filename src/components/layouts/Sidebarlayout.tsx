"use client"

import type React from "react"
import { useState } from "react"
import { Container } from "react-bootstrap"
import Sidebar from "../UI/Sidebar"
import TopBar from "../UI/Topbar"

export default function SidebarLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen] = useState(true)
  // const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="d-flex">
      <Sidebar isOpen={sidebarOpen}  />
      {/* <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} /> */}
      <div className={`main-content ${sidebarOpen ? "sidebar-open" : ""}`} style={{ flex: 1 }}>
        <TopBar  />
        {/* <TopBar onMenuClick={() => setSidebarOpen(!sidebarOpen)} /> */}
        <Container fluid className="p-4 main-content-bottom">
          {children}
        </Container>
      </div>
    </div>
  )
}

