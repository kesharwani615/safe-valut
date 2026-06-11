import React from 'react'
import { Route, Routes } from 'react-router'
import ChatScreen from './pages/SafeVoult/ChatScreen'
import { ChatProvider } from './context/ChatContext'
import FileList from './pages/SafeVoult/FilesList'
import DocConverter from './pages/SafeVoult/DocConverter'
import { LandingPage } from './pages/SafeVoult/LandingPage'
import { Modal, Spinner } from 'react-bootstrap'
import { useAppDispatch, useAppSelector } from './components/Hooks/hooks'
import { setMessage } from './store/Slices/ErrorResponseSlice'
import InfoModal from './components/Modals/InfoModal'
import SuccessModal from './components/Modals/SuccessModal'
import { setSuccessMessage } from './store/Slices/SuccessSlice'

export const Router: React.FC = () => {
  const selector = useAppSelector(e => e)
  const dispatch = useAppDispatch()
  return (
    <>
      <InfoModal
        show={selector?.errorResponse?.open}
        content={selector?.errorResponse?.message}
        submit={() => {
          dispatch(setMessage({ open: false, message: '' }))
        }}
      />
      <SuccessModal
        show={selector?.successModal?.open}
        content={selector?.successModal?.message}
        submit={() => {
          dispatch(setSuccessMessage({ open: false, message: '' }))
        }}
      />
      <Modal show={selector?.loaderData} centered contentClassName='loaderStyle' style={{ zIndex: 1200 }}>
        <Spinner className='m-auto text-white' />
      </Modal>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route
          path='/chat'
          element={
            <ChatProvider>
              <ChatScreen />
            </ChatProvider>
          }
        />
        <Route path='/files' element={<FileList />} />
        <Route path='/doc-converted' element={<DocConverter />} />
      </Routes>
    </>
  )
}

// const LoginKeeper: React.FC = () => {
//   const token = localStorage.getItem('Access_C')
//   return token ? <SidebarLayout><Outlet /></SidebarLayout> : <Navigate to='/sign-in' />
// }


// const AuthContainer: React.FC = () => {
//   const token = localStorage.getItem('Access_C')
//   return !token ? <Outlet /> : <Navigate to='/' />
// }

// const ProfileSetupContainer: React.FC = () => {
//   const token = sessionStorage.getItem('S_T')
//   return token ? <Outlet /> : <Navigate to='/sign-up' />
// }

// const CalenderContainer: React.FC = () => {
//   return <CalenderSidebarLayout><Outlet /></CalenderSidebarLayout>
// }

// const OfferDetailsRedirect: React.FC = () => {
//   const { id1, id2 } = useParams()
//   if (!id1 || !id2) return <Navigate to='/my-deals' replace />
//   return <Navigate to={`/my-deals/details/${id1}/offer-details2/${id2}`} replace />
// }
