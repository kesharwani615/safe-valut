import React, { ReactNode } from 'react'
import { Modal } from 'react-bootstrap'
import { CiCircleInfo } from "react-icons/ci";



interface Iprops {
    show: boolean;
    submit: () => void;
    toggle?: () => void;
    btnText?: string | React.ReactNode;
    content: string | ReactNode;
    heading?: string
}

const InfoModal: React.FC<Iprops> = ({ show, btnText, submit, content, heading, toggle }) => {
    return (
        <>
            <Modal show={show} centered contentClassName='rounded-4'>
                <Modal.Body className="text-center py-4 rounded-4">
                    <div className='text-center'>
                        <CiCircleInfo className='info-animate text-warning' size={90} />
                        {heading ? <>
                            <div className='fs-5 mt-3 fw-500'>{heading}</div>
                            {/* <div className='fs-5 mt-3 fw-500'>OTP verified successfully.</div> */}
                        </> : ''}
                        <div className={`${heading ? 'mt-2' : 'mt-3'} f-14`}>{content}</div>
                        <div className='d-flex gap-3 justify-content-center mt-3'>
                            <button className='btn f-14 btn-primary px-3 rounded-3' type='button' onClick={submit}>{btnText ? btnText : 'Ok'}</button>
                            {toggle ? <button className='btn f-14 border px-3 rounded-3' type='button' onClick={toggle}>Cancel</button> : ''}
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    )
}

export default InfoModal