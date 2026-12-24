import { useState } from 'react'
import {motion} from "motion/react";

import Text_message from './Components/Text_message';
import User_message from './Components/User_message';
import Ai_response from './Components/Ai_response';


function App() {

  const [isClicked,setIsClicked] = useState(false);
  
  return (
    <>
    <div className='flex flex-col  overflow-hidden h-dvh w-full px-4'>

      <header className='shrink-0 w-full py-3 border-b border-gray-300 mb-3'>
        AI chat
      </header>


      <main className='flex-1 overflow-y-auto min-h-0'>
        {
        isClicked?(
          <div className='flex flex-col w-full mx-auto max-w-3xl gap-3 '>
            <User_message  />
        <Ai_response/>
          </div>
        
      
      ):<div className='h-full flex items-center justify-center py-6'>hi,what i can do for you today?</div>
      }

      </main>
      <footer className='shrink-0 pb-6 pt-2'>
        <Text_message
      
      
      onToggle={()=>setIsClicked((prev)=>!prev)}
      />
      </footer>

      
      
      
    </div>
      
      
    </>
  )
}

export default App
