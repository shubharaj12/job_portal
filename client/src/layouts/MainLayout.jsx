import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
export default function MainLayout({children}){return <div className='min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-white'><Navbar/>{children}<Footer/></div>}
