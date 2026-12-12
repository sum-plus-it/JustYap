import './App.css'
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'

function App() {

  return (
    <>
      <header>

        <Show when="signed-out">
          <h1>Lets get started</h1>
          <SignInButton mode='modal'/>
          <SignUpButton mode='modal'/>
        </Show>

        <Show when="signed-in">
          <h1>you are logged in</h1>
          <UserButton />
        </Show>
        
      </header>
    </>
  )
}

export default App
