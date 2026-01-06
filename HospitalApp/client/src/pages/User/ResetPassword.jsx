import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router'
import { resetPassword } from '../../redux/actions/authActions'
import { logout, reset } from '../../redux/slice/authSlice'

const ResetPassword = () => {
  const {id} = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [oldPassword,setOldPassword] = useState('')
  const [newPassword,setNewPassword] = useState('')

  const {error,success} = useSelector(state => state.auth)

  const handleResetPassword = () =>{
    if(!oldPassword || !newPassword){
      return toast.error('Please provide old or new password')
    }
    dispatch(resetPassword({id,oldPassword,newPassword}))
    if(error){
      toast.error(error)
      dispatch(reset())
    }
    if(success){
      toast.success('Your Password Reset Please Login Again')
      navigate('/login')
      dispatch(logout())
      dispatch(reset())
    }
    
    
  }

  
  
  
  
  return (
    <div className='d-flex flex-column align-items-center justify-content-center' style={{minHeight:"80vh"}}>
        <h1>Reset Your Password</h1>
        <div className="mb-3">
          <label htmlFor="" className='me-3'>Enter Your Old Password</label>
          <input type="password" value={oldPassword} onChange={e => setOldPassword(e.target.value)} className='form-control' />
        </div>
        <div className="mb-3">
          <label htmlFor="" className='me-3'>Enter Your New Password</label>
          <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} className='form-control' />
        </div>
        <button className='btn btn-primary' onClick={handleResetPassword}>RESET PASSWORD</button>
    </div>
  )
}

export default ResetPassword