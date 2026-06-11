"use client"
// import { useNavigate } from "react-router";
import LogoImg from '../../../public/full-logo.png'
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import '../../assets/authpageAssets/css/style.css'
import '../../assets/authpageAssets/css/responsive.css'
import { IoSearchOutline } from "react-icons/io5";
import { useParamsValue } from "../../utils/utils";
import { useNavigate } from 'react-router';

interface SidebarProps {
    isOpen: boolean
    // onToggle: () => void
}

export default function CalenderSidebar({ isOpen }: SidebarProps) {
    const navigate = useNavigate()

    return (
        <>
            <div className={`sidebar ${isOpen ? "open" : ""}`} style={{ background: useParamsValue('type') === 'safe' ? '#00a884' : '' }}>
                <div className="sidebar-header">
                    <div className="d-flex align-items-center h-100 px-3">
                        <img
                            src={LogoImg}
                            alt="Logo"
                            className="w-100 pointer"
                            onClick={() => navigate('/')}
                            // onClick={() => window.location.href = 'https://mobulous.co.in/ICX/website/index.html'}
                        />
                    </div>
                </div>

                <div className="sidebar-content pt-3" >
                    <div className="CalendarArea" >
                        <div className="CalendarLeft" style={{ background: useParamsValue('type') === 'safe' ? '#00a884' : '' }}>
                            <div className="Calendar">
                                <aside>
                                    <button>
                                        <FaAngleLeft />
                                    </button>
                                    <strong>January 2024</strong>
                                    <button>
                                        <FaAngleRight />
                                    </button>
                                </aside>

                                <article>
                                    <ul>
                                        {["Mo", "Tu", "We", "Th", "Fr", "Sat", "Su"].map((day) => (
                                            <li key={day}>
                                                <span>{day}</span>
                                            </li>
                                        ))}
                                        {[...Array(31).keys()].map((day) => (
                                            <li key={day + 1} className={day + 1 === 13 ? "active" : ""}>
                                                <span>{day + 1}</span>
                                            </li>
                                        ))}
                                        {[1, 2, 3, 4].map((extraDay) => (
                                            <li key={`next-${extraDay}`}>
                                                <span>{extraDay}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            </div>
                            <div className="Plan">
                                <article>
                                    <span><IoSearchOutline className="fs-5 text-gray" /> </span>
                                    <input type="text" placeholder="Find calendar or room..." />
                                </article>

                                <h6>My Calendar</h6>

                                <ul>
                                    <li>
                                        <button className="active Red"> <span></span> Work Plan </button>
                                    </li>
                                    <li>
                                        <button className="Yellow"> <span></span> Project </button>
                                    </li>
                                    <li>
                                        <button className="Green"> <span></span> Holiday </button>
                                    </li>
                                    <li>
                                        <button className="White"> <span></span> Fitness </button>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

