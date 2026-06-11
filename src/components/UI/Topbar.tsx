import { Navbar, Form, InputGroup, Overlay, Offcanvas } from "react-bootstrap"
import { BsThreeDotsVertical } from "react-icons/bs";
import { AiOutlineQuestionCircle } from "react-icons/ai";
import { BiMessageDetail } from "react-icons/bi";
import { HiOutlineBell } from "react-icons/hi2";
import { TbSettings } from "react-icons/tb";
import { IoSearchSharp } from "react-icons/io5";
import User from "./User";
import { useRef, useState } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { IoCloseSharp } from "react-icons/io5";
import { PiArrowBendDownRightBold } from "react-icons/pi";
import { useNavigate } from "react-router";
import avatar from '../../../public/avatar.png'
import safeValt from '../../../public/safeValt.png'
import { TbLogout2 } from "react-icons/tb";
import { MdOutlineManageAccounts } from "react-icons/md";
import InfoModal from "../Modals/InfoModal";

// interface TopBarProps {
//   onMenuClick: () => void
// }

export default function TopBar() {
  // export default function TopBar({ onMenuClick }: TopBarProps) {
  const navigate = useNavigate()
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);
  const [show3, setShow3] = useState(false);
  const [showMessage, setShowMessage] = useState(false)
  const target1 = useRef(null);
  const target2 = useRef(null);
  const [warningModal, setWarningModal] = useState({
    open1: false,
    message: ''
  })

  function logout() {
    localStorage.removeItem('Access_C')
    navigate('/sign-in')
    setWarningModal(pre => ({ ...pre, open1: false, message: '' }))
  }

  return (
    <>
      <InfoModal
        show={warningModal.open1}
        submit={logout}
        toggle={() => {
          setWarningModal(pre => ({ ...pre, open1: false, message: '' }))
        }}
        content={warningModal.message}
        btnText={'Logout'}
      />
      <Offcanvas show={show2} onHide={() => {
        setShow2(false)
        setShowMessage(false)
      }} placement='end' backdropClassName="position-relative">
        {showMessage ? <div className="position-absolute bg-white shadow rounded w-100 mt-4" style={{ maxWidth: '400px', bottom: '0px', left: '-100%' }}>
          <div className="mb-2 py-3 fw-500 border-bottom p-4 d-flex align-items-center justify-content-between">
            <div className=" d-flex align-items-center">
              <img src={avatar} className="me-3 rounded-circle" width='45px' alt="" />
              <div className="">
                <div className="d-flex justify-content-between">
                  <h6 className="">User</h6>
                </div>
                <p className="f-12 mb-0 text-gray">Hello</p>
              </div>
            </div>
            <div className="d-flex gap-2">
              <button className='btn f-14 fw-500 p-0' onClick={() => navigate('/safe-vault')}><img src={safeValt} alt="" /> Safe Vault</button>
              <IoCloseSharp size={24} className="pointer" onClick={() => setShowMessage(false)} />
            </div>
          </div>
          <div className="px-4" style={{ height: '450px', overflowY: 'auto' }}>
            <div className="d-flex align-items-center gap-2">
              <div className="py-3 d-flex align-items-center">
                <img src={avatar} className="me-3 rounded-circle" width='50px' />
                <div className="">
                  It's a fascinating question! While the vast distances.
                </div>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2 bgw-blue rounded-4 px-3 mt-3">
              <div className="py-3 d-flex align-items-center">
                <img src={avatar} className="me-3 rounded-circle" width='50px' />
                <div className="">
                  It's a fascinating question! While the vast distances.
                </div>
              </div>
            </div>
            <div className="d-flex align-items-center gap-2 mt-3">
              <div className="py-3 d-flex align-items-center">
                <img src={avatar} className="me-3 rounded-circle" width='50px' />
                <div className="">
                  It's a fascinating question! While the vast distances.
                </div>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2 bgw-blue rounded-4 px-3 mt-3">
              <div className="py-3 d-flex align-items-center">
                <img src={avatar} className="me-3 rounded-circle" width='50px' />
                <div className="">
                  It's a fascinating question! While the vast distances.
                </div>
              </div>
            </div>

          </div>
          <div className="border-top p-2 py-3">
            <div className="input-group position-relative">
              <input type="text" className="form-control bg-light rounded-4 py-3 border-0" placeholder="" />
              <div className='position-absolute pt-2' style={{ right: '5px', top: '2px' }}>
                <button className="btn text-secondary fw-bold px-3 rounded-3 d-flex align-items-center gap-2" style={{ zIndex: '10' }}> <PiArrowBendDownRightBold /> <span className="">Send</span></button>
              </div>
            </div>
          </div>
        </div> : ''}
        <Offcanvas.Header closeButton>
          <Offcanvas.Title className="fw-bold fs-5">Chat</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body >
          {['John Wick', 'Yi Chun-Hwa', 'Su Xinyi', 'Jordi Santiago'].map((name, index) => (
            <div key={index} className="py-3 d-flex align-items-center pointer" onClick={() => setShowMessage(true)}>
              <img src={avatar} className="me-3 rounded-circle" width='45px' />
              <div className="">
                <div className="d-flex justify-content-between">
                  <h6 className="mb-1 fw-bold">{name}</h6>
                  <p className="mb-0 text-secondary f-12 fw-500" >Just now</p>
                </div>
                <p className="f-12 mb-0 text-gray">What about some coffee this afternoon to discuss?</p>
              </div>
            </div>
          ))}
          {['John Wick', 'Yi Chun-Hwa', 'Su Xinyi', 'Jordi Santiago'].map((name, index) => (
            <div key={index} className="py-3 d-flex align-items-center pointer" onClick={() => setShowMessage(true)}>
              <img src={avatar} className="me-3 rounded-circle" width='45px' />
              <div className="">
                <div className="d-flex justify-content-between">
                  <h6 className="mb-1 fw-bold">{name}</h6>
                  <p className="mb-0 text-secondary f-12 fw-500" >6h ago</p>
                </div>
                <p className="f-12 mb-0 text-gray fw-500">What about some coffee this afternoon to discuss?</p>
              </div>
            </div>
          ))}
          {['John Wick', 'Yi Chun-Hwa', 'Su Xinyi', 'Jordi Santiago'].map((name, index) => (
            <div key={index} className="py-3 d-flex align-items-center pointer" onClick={() => setShowMessage(true)}>
              <img src={avatar} className="me-3 rounded-circle" width='45px' />
              <div className="">
                <div className="d-flex justify-content-between">
                  <h6 className="mb-1 fw-bold">{name}</h6>
                  <p className="mb-0 text-secondary f-12 fw-500" >6h ago</p>
                </div>
                <p className="f-12 mb-0 text-gray fw-500">What about some coffee this afternoon to discuss?</p>
              </div>
            </div>
          ))}

        </Offcanvas.Body>
        <div className="border-top p-4 py-3">
          <button className="btn w-100 text-center p-0" onClick={() => {
            navigate('/messages')
            setShow2(false)
          }}>View all <MdOutlineKeyboardArrowRight size={18} /></button>
        </div>
      </Offcanvas>

      <Overlay target={target2.current} show={show3} placement="bottom">
        <div className="position-absolute end-0 bg-white shadow rounded-3 p-3 mt-4" style={{ maxWidth: '208px' }}>
          <div className="d-flex align-items-center gap-2 fw-600 pointer" onClick={() => {
            setShow3(false)
            navigate('/users-listing')
          }}>
            <MdOutlineManageAccounts size={20} /> Manage Users
          </div>
          <div className="d-flex align-items-center gap-2 fw-600 pointer mt-4" onClick={() => {
            setShow3(false)
            setWarningModal(pre => ({ ...pre, message: 'Are you sure you want to log out?', open1: true }))
          }}>
            <TbLogout2 size={20} /> Logout
          </div>

        </div>
      </Overlay>
      <Navbar className="border-bottom px-3 bgw-primary py-3">

        {/* navbar toggle button  */}

        {/* <button className="btn btn-link text-dark d-flex align-items-center" onClick={onMenuClick}>
       <FaRegUser size={20} />
     </button> */}

        {/* navbar toggle button  */}

        <Form className="d-flex align-items-center mx-3" style={{ flex: 1 }}>
          <InputGroup>
            <InputGroup.Text className="bg-white border-end-0">
              <IoSearchSharp size={16} />
            </InputGroup.Text>
            <Form.Control
              type="search"
              placeholder="Search..."
              className="border-start-0"
              style={{ maxWidth: "300px" }}
            />
          </InputGroup>
        </Form>

        <div className="d-flex align-items-center gap-3 ">
          <button className="btn btn-link bg-white text-dark" onClick={() => navigate('/customer-support')}>
            <AiOutlineQuestionCircle size={22} />
          </button>
          <button className="btn btn-link bg-white text-dark" onClick={() => setShow2(true)}>
            <BiMessageDetail size={22} />
          </button>
          <div>
            <button className="btn btn-link bg-white text-dark" ref={target1} onClick={() => setShow1(!show1)}>
              <HiOutlineBell size={22} />
            </button>
            <Overlay target={target1.current} show={show1} placement="bottom">
              <div className="position-absolute end-0 bg-white shadow rounded-4 mt-4" style={{ maxWidth: '378px' }}>
                <h5 className="mb-2 py-3 fw-500 border-bottom p-4">Notifications</h5>
                <div className="px-4" style={{ maxHeight: '450px', overflowY: 'auto' }}>
                  {['John Wick', 'Yi Chun-Hwa', 'Su Xinyi', 'Jordi Santiago'].map((name, index) => (
                    <div className="d-flex align-items-center gap-2">
                      <div className="dot bg-primary" />
                      <div key={index} className="py-3 d-flex align-items-center">
                        <img src={avatar} className="me-3 rounded-circle" width='50px' />
                        <div className="">
                          <div className="d-flex justify-content-between">
                            <h6 className="mb-1">{name}</h6>
                            <p className="mb-0 text-secondary f-12" >Just now</p>
                          </div>
                          <p className="f-12 mb-0 text-gray">What about some coffee this afternoon to discuss?</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  {['John Wick', 'Yi Chun-Hwa', 'Su Xinyi', 'Jordi Santiago'].map((name, index) => (
                    <div className="d-flex align-items-center gap-2">
                      <div className="dot bg-secondary" />
                      <div key={index} className="py-3 d-flex align-items-center">
                        <img src={avatar} className="me-3 rounded-circle" width='50px' />
                        <div className="">
                          <div className="d-flex justify-content-between">
                            <h6 className="mb-1">{name}</h6>
                            <p className="mb-0 text-secondary f-12" >Just now</p>
                          </div>
                          <p className="f-12 mb-0 text-gray">What about some coffee this afternoon to discuss?</p>
                        </div>
                      </div>
                    </div>
                  ))}


                </div>
                <div className="border-top p-4 py-3">
                  <button className="btn w-100 text-center p-0" onClick={() => {
                    navigate('/notifications')
                    setShow1(false)
                  }}>View all <MdOutlineKeyboardArrowRight size={18} /></button>
                </div>
              </div>
            </Overlay>
          </div>
          <button className="btn btn-link bg-white text-dark" onClick={() => navigate('/settings')}>
            <TbSettings size={22} />
          </button>
          <User />
          <button className="btn p-0" ref={target2} onClick={() => setShow3(!show3)}>
            <BsThreeDotsVertical className="text-white" size={22} />
          </button>

        </div>
      </Navbar>

    </>
  )
}

