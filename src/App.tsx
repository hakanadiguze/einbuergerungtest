import { Navigate,Route,Routes } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Test from './pages/Test'
import Questions from './pages/Questions'
export default function App(){return (<div><Header /><Routes><Route path='/' element={<Home />} /><Route path='/test' element={<Test />} /><Route path='/questions' element={<Questions />} /><Route path='*' element={<Navigate to='/' replace />} /></Routes><footer className='footer'><div className='container footerRow'><div>© {new Date().getFullYear()} Einbürgerungstest</div><div className='muted'>Built by <a href='https://hakanadiguzel.com' target='_blank' rel='noreferrer'>Hakan</a></div></div></footer></div>)}
