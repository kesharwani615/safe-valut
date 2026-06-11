"use client"
import { Nav } from "react-bootstrap"
import { FaRegUser } from "react-icons/fa";
import { GoCalendar } from "react-icons/go";
import { HiOutlineBell } from "react-icons/hi2";
import { MdKeyboardArrowRight } from "react-icons/md";
import { MdOutlineInsertChartOutlined } from "react-icons/md";
import { AiOutlineQuestionCircle } from "react-icons/ai";
import { Icons } from "../../assets/Icons";
import { NavLink, useNavigate } from "react-router";
import LogoImg from '../../../public/main-logo.png'

interface SidebarProps {
  isOpen: boolean
  // onToggle: () => void
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const navigate = useNavigate()

  return (
    <>
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <div className="d-flex align-items-center justify-content-center h-100 px-3 py-1">
            <img
              src={LogoImg}
              alt="Logo"
              className="h-100 pointer"
              onClick={() => navigate('/')}
              // onClick={() => window.location.href = 'https://mobulous.co.in/ICX/website/index.html'}
            />
          </div>
        </div>

        <div className="sidebar-content">
          <div className="section-label px-3 py-2 pt-4 text-white f-12">Main</div>
          <Nav className="flex-column px-2">
            <Nav.Link as={NavLink} to="/" className="text-white d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center ">
                <MdOutlineInsertChartOutlined size={20} className="me-2" />
                Dashboard
              </div>
              <MdKeyboardArrowRight className="arrow-icon" size={20} />
            </Nav.Link>
            <Nav.Link as={NavLink} to="/my-profile" className="text-white d-flex align-items-center justify-content-between mt-1">
              <div className="d-flex align-items-center ">
                <FaRegUser size={18} className="me-2" />
                My Profile
              </div>
              <MdKeyboardArrowRight className="arrow-icon" size={20} />
            </Nav.Link>
            <Nav.Link
              as={NavLink}
              to="/my-deals?tab=live"
              className="text-white d-flex align-items-center justify-content-between mt-1"
            >
              <div className="d-flex align-items-center gap-2">
                <Icons.DealIcon />
                My Deals
              </div>
              <MdKeyboardArrowRight className="arrow-icon" size={20} />
            </Nav.Link>

            <Nav.Link
              as={NavLink}
              to="/calendar"
              className="text-white d-flex align-items-center justify-content-between mt-1"
            >
              <div className="d-flex align-items-center ">
                <GoCalendar size={20} className="me-2" />
                Calendar/Meetings
              </div>
              <MdKeyboardArrowRight className="arrow-icon" size={20} />
            </Nav.Link>

            <Nav.Link
              as={NavLink}
              to="/notifications"
              className="text-white d-flex align-items-center justify-content-between mt-1"
            >
              <div className="d-flex align-items-center ">
                <HiOutlineBell size={22} className="me-2" />
                Notification
              </div>
              <MdKeyboardArrowRight className="arrow-icon" size={20} />
            </Nav.Link>

            <Nav.Link
              as={NavLink}
              to="/my-promotions"
              className="text-white d-flex align-items-center justify-content-between mt-1"
            >
              <div className="d-flex align-items-center gap-2">
                <Icons.PromotionIcon />
                My Promotions / Ads
              </div>
              <MdKeyboardArrowRight className="arrow-icon" size={20} />
            </Nav.Link>

            <Nav.Link
              as={NavLink}
              to="/statementsAndReports"
              className="text-white d-flex align-items-center justify-content-between mt-1"
            >
              <div className="d-flex align-items-center gap-2">
                <Icons.StatementIcon />
                Statements/Reports
              </div>
              <MdKeyboardArrowRight className="arrow-icon" size={20} />
            </Nav.Link>

          </Nav>

          <div className="section-label px-3 py-2 mt-3 text-white f-12">Others</div>
          <Nav className="flex-column px-3">

            <Nav.Link
              as={NavLink}
              to="/customer-support"
              className="text-white d-flex align-items-center justify-content-between mt-1"
            >
              <div className="d-flex align-items-center ">
                <AiOutlineQuestionCircle size={20} className="me-2" />
                Customer Support
              </div>
              <MdKeyboardArrowRight className="arrow-icon" size={20} />
            </Nav.Link>

            <Nav.Link
              as={NavLink}
              to="/knowledgebase"
              className="text-white d-flex align-items-center justify-content-between mt-1"
            >
              <div className="d-flex align-items-center gap-2">
                <Icons.KnowledgeIcon />
                Knowledge Base
              </div>
              <MdKeyboardArrowRight className="arrow-icon" size={20} />
            </Nav.Link>

            <Nav.Link
              as={NavLink}
              to="/subscription"
              className="text-white d-flex align-items-center justify-content-between mt-1"
            >
              <div className="d-flex align-items-center gap-2">
                <Icons.subscriptionIcon />
                Subscription
              </div>
              <MdKeyboardArrowRight className="arrow-icon" size={20} />
            </Nav.Link>
          </Nav>
        </div>

        <div className="sidebar-footer p-3">
          <div className="rounded bgw-primary-dark px-2 py-3 text-center text-white">
            <div className="f-14 fw-300">Make Your Deal Journey Easy with <span className="fw-500">Professional Help!</span></div>
            <div className="f-11 mt-2 fw-300">Facing a complex deal? With the right professional, you can streamline the process.</div>
            <div className="text-center my-3">
              <button className="btn text-white bgw-primary" onClick={() => navigate('/hire-professionals')}>Hire Professional</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

