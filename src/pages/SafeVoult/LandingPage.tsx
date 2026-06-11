import React from 'react'
// import waterMark from '../../assets/safeVaultAssets/images/safe-vault-water-mark-icon.png'
import privacy from '../../assets/safeVaultAssets/images/privacy.png'
import card1 from '../../assets/safeVaultAssets/images/1.png'
import card2 from '../../assets/safeVaultAssets/images/2.png'
import card3 from '../../assets/safeVaultAssets/images/3.png'
import card4 from '../../assets/safeVaultAssets/images/4.png'
import { useNavigate } from 'react-router'
import { useVaultSession } from '../../context/VaultSessionContext'
// import { OTPPassword } from './OTPPassword'
import { IoExitOutline } from "react-icons/io5";


export const LandingPage: React.FC = () => {
    const navigate = useNavigate()
    const { isAuthenticated, error, bootstrap } = useVaultSession()

    console.log("isAuthenticated, error, bootstrap:",isAuthenticated, error, bootstrap)

    return (
        <>

            {/* <OTPPassword isOpen={show} onClose={() => setShow(false)} /> */}
            <main className='landingPage pt-5'>
                <div className="text-white fs-6 fw-500 pointer position-absolute d-flex align-items-center gap-2" style={{ top: '10px', right: '10px' }} onClick={() => navigate('/')}>Exit <IoExitOutline size={20} /></div>

                {/* <span className="water-mark2">
                    <img src={waterMark} alt="" />
                </span> */}
                <div className='text-center text-white container' >
                    {error ? (
                        <div className="alert alert-danger mx-auto mb-4" style={{ maxWidth: '640px' }}>
                            {error}
                        </div>
                    ) : null}
                    {isAuthenticated && bootstrap ? (
                        <p className="text-white-50 mb-4">
                            {bootstrap.inboxPreview.conversationCount} conversations
                            {bootstrap.inboxPreview.unreadCount > 0
                                ? ` · ${bootstrap.inboxPreview.unreadCount} unread`
                                : ''}
                        </p>
                    ) : null}
                    <h1>
                        We protect everything  <img src={privacy} width='110px' alt="" />    valuable in a high security safe vault
                    </h1>
                    <div className='row justify-content-center'>
                        <div className='col-md-3 mt-5'>
                            <div className='folderCard pointer p-4 pb-5' onClick={() => navigate('/chat')}>
                                <img src={card1} className='mt-5' alt="" />
                                <h4 className='mt-4'>Chat</h4>
                                <p className='mt-3'>We require some additional details about you and We require some additional details about you and</p>
                            </div>
                        </div>
                        <div className='col-md-3 mt-5'>
                            <div className='folderCard pointer p-4 pb-5' onClick={() => navigate('/doc-converted')}>
                                <img src={card2} className='mt-5' alt="" />
                                <h4 className='mt-4'>Document Converter</h4>
                                <p className='mt-3'>We require some additional details about you and We require some additional details about you and</p>
                            </div>
                        </div>
                        <div className='col-md-3 mt-5'>
                            <div className='folderCard pointer p-4 pb-5' onClick={() => navigate('/doc-converted')}>
                                <img src={card3} className='mt-5' alt="" />
                                <h4 className='mt-4'>Video Call</h4>
                                <p className='mt-3'>We require some additional details about you and We require some additional details about you and</p>
                            </div>
                        </div>
                        <div className='col-md-3 mt-5'>
                            <div className='folderCard pointer p-4 pb-5' onClick={() => navigate('/files')}>
                                <img src={card4} className='mt-5' alt="" />
                                <h4 className='mt-4'>Digital Sign</h4>
                                <p className='mt-3'>We require some additional details about you and We require some additional details about you and</p>
                            </div>
                        </div>
                        <div className='col-md-3 mt-5'>
                            <div className='folderCard pointer p-4 pb-5' onClick={() => navigate('/files')}>
                                <img src={card2} className='mt-5' alt="" />
                                <h4 className='mt-4'>Files</h4>
                                <p className='mt-3'>We require some additional details about you and We require some additional details about you and</p>
                            </div>
                        </div>
                        {/* 
                        <div className='col-md-3 mt-5'>
                            <div className='folderCard p-4 pb-5' onClick={()=>navigate('')}>
                                <img src={card1} className='mt-5' alt="" />
                                <h4 className='mt-4'>Chat</h4>
                                <p className='mt-3'>We require some additional details about you and We require some additional details about you and</p>
                            </div>
                        </div> */}
                    </div>
                </div>
            </main>
        </>
    )
}
