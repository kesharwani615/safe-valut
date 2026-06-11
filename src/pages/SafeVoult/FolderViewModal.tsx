import React from 'react';
import { Modal, Form } from 'react-bootstrap';
import avatar from '../../../public/avatar.png'
import { FaRegFileAlt } from "react-icons/fa";
import { LuMail } from "react-icons/lu";
import { IoIosArrowDown } from "react-icons/io";

interface Iprops {
    open: boolean,
    toggle: () => void
}

const FolderViewModal:React.FC<Iprops> = ({ open, toggle }) => {
  return (
    <Modal show={open} onHide={toggle} centered >
      <Modal.Body>
        <div className="">
          {/* <Button variant="link" className="CloseModal" onClick={toggle}>
            &times;
          </Button> */}
          <h6 className="mt-4 mb-4">Income tax filing (AY 2021)</h6>
          <Form.Control type="text" placeholder="Add people, group and calendar events" />

          <div className="section mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h6>People with access</h6>
              <LuMail />
            </div>
            <div className="d-flex align-items-center">
              <img src={avatar} alt="User Profile" className="me-2" />
              <div className='w-100'>
                <strong>Renil Mathew</strong>
                <div className="d-flex justify-content-between w-100">
                  <div className='text-gray'>renilmathew321@gmail.com</div>
                  <div className="text-end">(Owner)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="section mt-4">
            <h6 className="mb-4">General access</h6>
            <div className="user d-flex align-items-center gap-2">
              <div>
              <div className='bg-black rounded-circle d-flex justify-content-center align-items-center' style={{width:'50px',height:'50px'}}>
                <FaRegFileAlt size={22} color='#fff' />
              </div>
              </div>
              <div className='w-100'>
                <strong className='text-black'>Anyone with this Document <IoIosArrowDown/> </strong>
                <div className="d-flex align-items-center justify-content-between gap-2">
                  <p className="mb-0 text-gray">Anyone on the safe vault can access this</p>
                  <Form.Select className='border-0' style={{maxWidth:'120px'}}>
                    <option>Editor</option>
                    <option>Viewer</option>
                    <option>Commenter</option>
                  </Form.Select>
                </div>
              </div>
            </div>
          </div>

          <div className="footer mt-4 text-end">
            <button className='btn verifyBtn px-4 rounded-3' onClick={toggle} >Done</button>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default FolderViewModal;