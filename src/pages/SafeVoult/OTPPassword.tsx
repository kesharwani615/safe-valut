import React, { useState } from 'react';
import { Modal, Form } from 'react-bootstrap';
import Illustration from '../../assets/safeVaultAssets/images/Illustration.png'
// import { AiOutlineClose } from "react-icons/ai";
import { IoShieldOutline } from "react-icons/io5";
import { FaCircleCheck } from "react-icons/fa6";

interface SafeVaultLoginModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const OTPPassword: React.FC<SafeVaultLoginModalProps> = ({ isOpen, onClose }) => {
    const [pin, setPin] = useState(["", "", "", ""]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
       const val = e.target.value;
       if (/^\d$/.test(val) || val === '') {
         const newOtp = [...pin];
         newOtp[index] = val;
         setPin(newOtp);
         if (val !== '' && index < pin.length - 1) {
           document.getElementById(`otp-input-${index + 1}`)?.focus();
         }
       }
     };
     function submitData():void{
        onClose()
     }

    return (
        <Modal show={isOpen} centered>
            <Modal.Body>
                <div className='f-18 fw-500'>Precision Security for Your Data</div>
                <div className="text-center mt-4">
                    <img src={Illustration} alt="Illustration" className="mb-3" />
                    <p className="text-muted">
                        We require some additional details about you and your business to comply with regulations and begin processing your payments.
                    </p>
                </div>
                {/* PIN Input Fields */}
                <div className="d-flex justify-content-center gap-2 my-4">
                    {pin.map((digit, index) => (
                        <Form.Control
                            key={index}
                            type="text"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleChange(e as React.ChangeEvent<HTMLInputElement>, index)}
                            className="text-center"
                            id={`otp-input-${index}`}
                            style={{ width: "40px", height: "40px" }}
                        />
                    ))}
                </div>

                <button  className="btn w-100 verifyBtn" onClick={submitData}>
                   <IoShieldOutline size={18}/> Verify your account
                </button>
                
                <ul className="mt-3 text-muted">
                    <li><FaCircleCheck className='me-2 fs-5' color='rgba(42, 53, 61, 1)'/> Quick and straightforward access with a secure 4-digit PIN.</li>
                    <li className='mt-2'><FaCircleCheck className='me-2 fs-5' color='rgba(42, 53, 61, 1)'/> Enhanced protection with AES-256 encryption and multi-factor authentication.</li>
                </ul>
            </Modal.Body>
        </Modal>
    );
};
