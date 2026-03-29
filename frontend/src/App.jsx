import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Front from './pages/Upload/Front'
function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/upload' element={<Front/>}/>
    </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default App
