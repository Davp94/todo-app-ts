import './App.css'
import { ThemeProvider } from './state-management/theme-provider'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import Header from './common/component/Header'

function App() {

  return (
    <>
      <ThemeProvider>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path='/' element={<HomePage />}/>
            <Route path='/about' element={<AboutPage />}/>
          </Routes>
        </BrowserRouter>
        <div></div>
      </ThemeProvider>
    </>
  )
}

export default App;
