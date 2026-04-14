
import { Show,SignInButton,SignOutButton,SignUpButton,UserButton,useUser } from '@clerk/react'
import { Navigate, Route ,Routes} from 'react-router'
import Home from '../src/Pages/Home'
import Help from '../src/Pages/Help'
import About from './Pages/About'
import { Toaster } from 'react-hot-toast'

function App() {
  const {isSignedIn}=useUser();
  
  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={isSignedIn?<About/>:<Navigate to='/'/>}/>
      <Route path='/help' element={<Help/>}/>
    {/* <h1 className='bg-amber-500 m-5 text-center'>HELLO ! </h1> */}

    </Routes>

    <Toaster toastOptions={{duration:3000}}/>
    </>
  )
}

export default App
