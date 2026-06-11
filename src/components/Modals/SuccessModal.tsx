import React from 'react'
import { Modal } from 'react-bootstrap'
import { IoIosCheckmarkCircleOutline } from "react-icons/io";


interface IProps {
    show: boolean;
    submit: () => void;
    btnText?: string;
    content: string;
    heading?: string
}

const SuccessModal: React.FC<IProps> = ({ show, btnText, submit, content, heading }) => {
    return (
        <>
            <Modal show={show} centered contentClassName='rounded-4'>
                <Modal.Body className="text-center py-4 border-none">
                    <div className='text-center'>
                        <IoIosCheckmarkCircleOutline className='info-animate text-success' size={90} />
                        {heading ? <>
                            <div className='fs-5 mt-3 fw-500'>{heading}</div>
                            {/* <div className='fs-5 mt-3 fw-500'>OTP verified successfully.</div> */}
                        </> : ''}
                        <div className={`${heading?'mt-2':'mt-3'} f-14`}>{content}</div>
                        <button className='btn f-14 mt-3 btn-primary px-3 rounded-3' onClick={submit}>{btnText ? btnText : 'Ok'}</button>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    )
}

export default SuccessModal