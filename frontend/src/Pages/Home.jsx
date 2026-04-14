import React from 'react'
import {toast} from 'react-hot-toast'
import { Show,SignInButton,SignOutButton,SignUpButton,UserButton,useUser } from '@clerk/react'

const Home = () => {
  return (
    <>

    <div className='bg-amber-500 m-5 text-center'>Home</div>
    <button className='bg-amber-900 h-7 w-32' onClick={()=>toast.error("Successful")}>Click Here</button>
    <Show when="signed-out">
      <SignInButton mode='modal' >Login</SignInButton>
      <SignUpButton mode='modal'/>
    </Show>
    <Show when="signed-in">
      <UserButton/>
      <SignOutButton/>
    </Show>
    </>
  )
}

export default Home