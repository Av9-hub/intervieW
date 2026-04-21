
import { SignInButton,SignOutButton,SignUpButton,UserButton,useUser } from '@clerk/clerk-react'
import { Navigate, Route ,Routes} from 'react-router'
import HomePage from '../src/Pages/Home.jsx'
import Help from '../src/Pages/Help'
import About from './Pages/About'
import ProblemsPage from './Pages/ProblemsPage.jsx'
import ProblemPage from './Pages/ProblemPage.jsx'
import DashboardPage from './Pages/Dashboardpage.jsx'
import { Toaster } from 'react-hot-toast'

function App() {
  const {isSignedIn,isLoaded}=useUser();
  if(!isLoaded) return null;
  
  return (
    <>
    <Routes>
      <Route path='/' element={!isSignedIn?<HomePage/>:<Navigate to={"/dashboard"}/> }/>

      <Route path="/dashboard" element={isSignedIn ? <DashboardPage /> : <Navigate to={"/"} />} />

      <Route path="/problems" element={isSignedIn ? <ProblemsPage /> : <Navigate to={"/"} />} />
      <Route path="/problem/:id" element={isSignedIn? <ProblemPage/>: <Navigate to={"/"}/>}/>
    {/* <h1 className='bg-amber-500 m-5 text-center'>HELLO ! </h1> */}

    </Routes>

    <Toaster toastOptions={{duration:3000}}/>
    </>
  )
}

export default App
