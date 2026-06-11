"use client"

import type React from "react"
import { useState } from "react"
import { Container } from "react-bootstrap"
import CalenderSidebar from "../UI/CalenderSidebar"
import { useParamsValue } from "../../utils/utils";

export default function CalenderSidebarLayout({ children }: { children: React.ReactNode }) {
    const [sidebarOpen] = useState(true)
    // const [sidebarOpen, setSidebarOpen] = useState(true)

    return (
        <div className="d-flex">
            <CalenderSidebar isOpen={sidebarOpen} />
            {/* <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} /> */}
            <div className={`main-content ${sidebarOpen ? "sidebar-open" : ""}`} style={{ flex: 1, background: useParamsValue('type') === 'safe' ? '#000' : '#fff', color: useParamsValue('type') === 'safe' ? '#fff' : '' }}>
                <Container fluid className="p-2 main-content-bottom" style={{ height: '100vh' }}>
                    {children}
                </Container>
            </div>
        </div>
    )
}

