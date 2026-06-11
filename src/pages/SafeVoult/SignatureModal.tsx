import React from 'react'
import { Modal } from 'react-bootstrap'
import signature from '../../assets/safeVaultAssets/images/signature.png'

interface Iprops {
    open: boolean,
    toggle: () => void
}

export const SignatureModal: React.FC<Iprops> = ({ open, toggle }) => {
    return (
        <>
            <Modal show={open}  centered >
                <Modal.Body>
                    <h5 className='fw-bold'>Add your signature</h5>
                    <img src={signature} className='w-100' alt="" />
                    <div className='d-flex justify-content-center mt-3'>
                        <button className='btn verifyBtn px-4 rounded-3' onClick={toggle}>Done</button>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    )
}
