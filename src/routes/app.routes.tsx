
import {Routes, Route, Navigate}  from 'react-router-dom'
import AuthPage from '../pages/auth/AuthPage'
import HomePage from '../pages/home/HomePage'
import ProfilePage from '../pages/profile/ProfilePage'

export const AppRoutes = () => {
  return (
    <Routes>
        <Route path='/auth' element={<AuthPage/>}/>
        <Route path='/home' element={<HomePage/>}/>
        <Route path='/profile' element={<ProfilePage/>}/>

        <Route path='*' element={<Navigate to="/auth" />} />
    </Routes>
  )
}
