import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import LandingPage from './pages/LandingPage';
import GenericPage from './pages/GenericPage';
const pages=['Login','Register','Forgot Password','Dashboard','User Profile','Edit Profile','Browse Jobs','Job Details','Saved Jobs','Applications','Notifications','Messages','Recruiter Dashboard','Post Job','Applicants Management','Company Page','Pricing Page','Admin Dashboard'];
export default function App(){return <MainLayout><Routes><Route path='/' element={<LandingPage/>}/><Route path='/about' element={<GenericPage title='About Leapfrog'/>}/><Route path='/contact' element={<GenericPage title='Contact'/>}/><Route path='/faq' element={<GenericPage title='FAQ'/>}/>{pages.map(p=><Route key={p} path={`/${p.toLowerCase().replace(/\s+/g,'-')}`} element={<GenericPage title={p}/>}/>) }<Route path='*' element={<GenericPage title='404 - Page Not Found'/>}/></Routes></MainLayout>}
