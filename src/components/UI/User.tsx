import { useNavigate } from 'react-router'
import avatar from '../../../public/avatar.png'

export default function User() {
  const navigate = useNavigate()
  const displayName = 'User'

  return (
    <>
      <div className='d-flex align-items-center gap-2 pointer' onClick={() => navigate('/my-account')}>
        <div className='avatar'>
          <img src={avatar} alt="" />
        </div>
        <div className='text-white f-14 fw-500'>
          <div className='text-wrap' title={displayName}>
            {displayName}
          </div>
          <small className='f-12'>Company</small>
        </div>
      </div>
    </>
  )
}
