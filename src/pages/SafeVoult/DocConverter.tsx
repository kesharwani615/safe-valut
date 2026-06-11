import React, { useState } from "react";
import '../../assets/safeVaultAssets/css/style.css'
import userImg from '../../assets/safeVaultAssets/images/user.png'
import LogoImg from '../../assets/safeVaultAssets/images/Logo.png'
import chat1 from '../../assets/safeVaultAssets/images/chat-icon.png'
import IconChat from '../../assets/safeVaultAssets/images/icon-chat-vg.png'
import dealJourny from '../../assets/safeVaultAssets/images/deal-journey-icon.png'
import fileDoc from '../../assets/safeVaultAssets/images/file-docs-icon.png'
import icon1 from '../../assets/safeVaultAssets/images/Icon-one.png'
import icon2 from '../../assets/safeVaultAssets/images/Icon-two.png'
import icon3 from '../../assets/safeVaultAssets/images/Icon-three.png'
import icon4 from '../../assets/safeVaultAssets/images/Icon-four.png'
import word from '../../assets/safeVaultAssets/images/word.png'
import powerPoint from '../../assets/safeVaultAssets/images/power-point.png'
import excel from '../../assets/safeVaultAssets/images/excel.png'
import htmlImg from '../../assets/safeVaultAssets/images/html.png'
import waterMark from '../../assets/safeVaultAssets/images/safe-vault-water-mark-icon.png'
import { IoSearchOutline } from "react-icons/io5";
import { Collapse } from "react-bootstrap";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import { MdArrowBack } from "react-icons/md";
import { useNavigate } from "react-router";
import { SignatureModal } from "./SignatureModal";
import FileConverterModal from "./FileConverterModal";
import { IoExitOutline } from "react-icons/io5";


const DocConverter: React.FC = () => {
    const navigate = useNavigate()
    const [open1, setOpen1] = useState(true);
    const [open2, setOpen2] = useState(false);
    const [open4, setOpen4] = useState(false);
    const [activeMsg, setActiveMsg] = useState(0)


    return (
        <div className="safeVoltInner">
            <FileConverterModal open={open2} toggle={() => setOpen2(false)} />
            <SignatureModal open={open4} toggle={() => setOpen4(false)} />

            {/* Header Section */}
            <div className="Header">
                <div className="HeaderLeft"><div className="text-white pointer" onClick={() => navigate('/')}>Exit safe vault <IoExitOutline /></div></div>
                <div className="Navigation">
                    <div className="CustomSearch">
                        <input type="text" className="form-control" placeholder="Search" />
                        <IoSearchOutline className="searchIcon" />
                    </div>
                    <div className="Avater">
                        <a href="#">
                            <figure>
                                <img src={userImg} alt="User" />
                            </figure>
                        </a>
                    </div>
                </div>
            </div>

            {/* Sidebar Navigation */}
            <div className="SidenavBar">
                <div className="Logo">
                    <img src={LogoImg} alt="Logo" />
                </div>
                <ul>
                    {[...Array(7)].map((_, index) => (
                        <li key={index} className={index === activeMsg ? "active" : ""}>
                            <a className="pointer" onClick={() => setActiveMsg(index)}>
                                <span className="side-nav-icon">
                                    <img src={chat1} alt="icon" />
                                </span>
                                VasTech Group<span className="side-nav-date">2/24/24</span>
                                <p>Embark on a journey through space...</p>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Chat Wrapper */}
            <div className="WrapperArea">
                <div className="WrapperBox">
                    <div className="converter">
                        <div className="header">
                            <div className="Back-button" onClick={() => navigate('/safe-vault')}><MdArrowBack color="rgba(0, 128, 128, 1)" /> Files</div>
                        </div>
                        <div className="converter-container mt-4 position-relative">
                            <span className="water-mark">
                                <img src={waterMark} alt="" />
                            </span>
                            <div className="converter-card" onClick={() => setOpen2(true)}>
                                <div data-toggle="modal" data-target="#pdfModal" className="converter-icon"><img
                                    src={word} alt="" /></div>
                                <h2>Word to PDF</h2>
                                <p>Make DOC and DOCX files easy to read by converting them to PDF.</p>
                            </div>
                            <div className="converter-card" onClick={() => setOpen2(true)}>
                                <div data-toggle="modal" data-target="#pdfModal" className="converter-icon"><img
                                    src={powerPoint} alt="" /></div>
                                <h2>PowerPoint to PDF</h2>
                                <p>Make PPT and PPTX slideshows easy to view by converting them to PDF.</p>
                            </div>
                            <div className="converter-card" onClick={() => setOpen2(true)}>
                                <div data-toggle="modal" data-target="#pdfModal" className="converter-icon"><img
                                    src={excel} alt="" /></div>
                                <h2>Excel to PDF</h2>
                                <p>Make PPT and PPTX slideshows easy to view by converting them to PDF.</p>
                            </div>
                            <div className="converter-card" onClick={() => setOpen2(true)}>
                                <div data-toggle="modal" data-target="#pdfModal" className="converter-icon"><img
                                    src={htmlImg} alt="" /></div>
                                <h2>html to PDF</h2>
                                <p>Make PPT and PPTX slideshows easy to view by converting them to PDF.</p>
                            </div>

                        </div>
                        <div className="converter-container mt-4">

                            <div className="converter-card" onClick={() => setOpen2(true)}>
                                <div data-toggle="modal" data-target="#pdfModal" className="converter-icon"><img
                                    src={word} alt="" /></div>
                                <h2>PDF to Word</h2>
                                <p>Make DOC and DOCX files easy to read by converting them to PDF.</p>
                            </div>
                            <div className="converter-card" onClick={() => setOpen2(true)}>
                                <div data-toggle="modal" data-target="#pdfModal" className="converter-icon"><img
                                    src={powerPoint} alt="" /></div>
                                <h2>PDF to PowerPoint</h2>
                                <p>Make PPT and PPTX slideshows easy to view by converting them to PDF.</p>
                            </div>
                            <div className="converter-card" onClick={() => setOpen2(true)}>
                                <div data-toggle="modal" data-target="#pdfModal" className="converter-icon"><img
                                    src={excel} alt="" /></div>
                                <h2>PDF to Excel</h2>
                                <p>Make PPT and PPTX slideshows easy to view by converting them to PDF.</p>
                            </div>
                            <div className="converter-card" onClick={() => setOpen2(true)}>
                                <div data-toggle="modal" data-target="#pdfModal" className="converter-icon"><img
                                    src={htmlImg} alt="" /></div>
                                <h2>PDF to html</h2>
                                <p>Make PPT and PPTX slideshows easy to view by converting them to PDF.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Sidebar */}
            <div className="SidenavBar-right">
                <div className="SidenavArea">
                    <div className="SidenavHead">
                        <figure>
                            <img src={IconChat} alt="" />
                        </figure>
                        <h4>VasTech Group</h4>
                    </div>
                    <div className="SidenavBody px-3 pb-3" style={{ overflowY: 'auto' }}>
                        <div className="w-100 p-2 border rounded-3">
                            <div className="d-flex justify-content-between pointer" onClick={() => setOpen1(!open1)}>
                                <div>
                                    <span className="Icon">
                                        <img src={dealJourny} alt="" />
                                    </span>
                                    <span className="text-white ms-2">Deal Journey</span>
                                </div>
                                <div className="text-white">
                                    {open1 ? <IoIosArrowUp size={16} /> : <IoIosArrowForward size={16} />}
                                </div>
                            </div>
                            <Collapse in={open1}>
                                <ol className="px-3 mt-4">
                                    <div className="deal-step completed" style={{ color: '#fff' }}>Offer Received
                                        <span className="Icon-one"><img src={icon1} alt="" /></span>
                                        <span style={{ color: 'green', fontSize: '12px', fontWeight: '500' }}> Completed</span>
                                        <p className="description">Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                                    </div>
                                    <div className="deal-step">Offer Accepted
                                        <span className="Icon-two"><img src={icon2} alt="" /></span>
                                        <p className="description">Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                                    </div>
                                    <div className="deal-step" style={{ color: '#676767' }}>Lorem Ipsum
                                        <span className="Icon-three"><img src={icon3} alt="" /></span>
                                        <p className="description">Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                                    </div>
                                    <div className="deal-step" style={{ color: '#676767' }}>Lorem Ipsum
                                        <span className="Icon-four"><img src={icon4} alt="" /></span>
                                        <p className="description">Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                                    </div>

                                </ol>
                            </Collapse>
                        </div>
                        <div className="w-100 p-2 border rounded-3 mt-3">
                            <div className="d-flex justify-content-between pointer" onClick={() => navigate('/safe-vault/files')}>
                                <div>
                                    <span className="Icon">
                                        <img src={fileDoc} alt="" />
                                    </span>
                                    <span className="text-white ms-2">Files and Documents</span>
                                </div>
                                <div className="text-white">
                                    {false ? <IoIosArrowUp size={16} /> : <IoIosArrowForward size={16} />}
                                </div>
                            </div>
                            {/* <Collapse in={open2}>
                                <div></div>
                            </Collapse> */}
                        </div>
                        <div className="w-100 p-2 border rounded-3 mt-3">
                            <div className="d-flex justify-content-between pointer" onClick={() => navigate('/safe-vault/doc-converted')}>
                                <div>
                                    <span className="Icon">
                                        <img src={dealJourny} alt="" />
                                    </span>
                                    <span className="text-white ms-2">Document Converter</span>
                                </div>
                                <div className="text-white">
                                    {false ? <IoIosArrowUp size={16} /> : <IoIosArrowForward size={16} />}
                                </div>
                            </div>
                            {/* <Collapse in={open3}>
                                <div></div>
                            </Collapse> */}
                        </div>
                        <div className="w-100 p-2 border rounded-3 mt-3">
                            <div className="d-flex justify-content-between pointer" onClick={() => navigate('/safe-vault/files')}>
                                <div>
                                    <span className="Icon">
                                        <img src={dealJourny} alt="" />
                                    </span>
                                    <span className="text-white ms-2">Digital signing</span>
                                </div>
                                <div className="text-white">
                                    {false ? <IoIosArrowUp size={16} /> : <IoIosArrowForward size={16} />}
                                </div>
                            </div>
                            <Collapse in={open4}>
                                <div></div>
                            </Collapse>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default DocConverter;
