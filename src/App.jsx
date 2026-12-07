import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar'; import Footer from './components/Footer';
import HomePage from './pages/HomePage'; import PortfolioPage from './pages/PortfolioPage'; import ThreeDLibraryPage from './pages/ThreeDLibraryPage';
function SiteLayout(){ const navigate=useNavigate(); const location=useLocation(); const [selectedProjectId,setSelectedProjectId]=useState('logitrack-erp'); const [prefillInquiry,setPrefillInquiry]=useState(null);
const activeRoute=location.pathname==='/portfolio'?'portfolio':location.pathname==='/3d-library'?'library':'home';
const handleNavigateHome=(sectionId='top',payload=null)=>{if(payload)setPrefillInquiry(payload);navigate('/');setTimeout(()=>{if(sectionId==='top')window.scrollTo({top:0,behavior:'smooth'});else document.getElementById(sectionId)?.scrollIntoView({behavior:'smooth'});},60);};
const handleOpenPortfolio=(id='logitrack-erp')=>{setSelectedProjectId(id);navigate('/portfolio');window.scrollTo({top:0,behavior:'smooth'});}; const handleOpenLibrary=()=>{navigate('/3d-library');window.scrollTo({top:0,behavior:'smooth'});};
return <><Navbar activeRoute={activeRoute} onNavigateHome={handleNavigateHome} onOpenPortfolio={handleOpenPortfolio} onOpenLibrary={handleOpenLibrary}/><main><Routes>
<Route path="/" element={<HomePage onOpenPortfolio={handleOpenPortfolio} onOpenLibrary={handleOpenLibrary} prefillInquiry={prefillInquiry} clearPrefillInquiry={()=>setPrefillInquiry(null)}/>}/>
<Route path="/portfolio" element={<PortfolioPage selectedProjectId={selectedProjectId} onSelectProject={setSelectedProjectId} onNavigateHome={handleNavigateHome}/>}/>
<Route path="/3d-library" element={<ThreeDLibraryPage onNavigateHome={handleNavigateHome}/>}/><Route path="*" element={<HomePage onOpenPortfolio={handleOpenPortfolio} onOpenLibrary={handleOpenLibrary} prefillInquiry={prefillInquiry} clearPrefillInquiry={()=>setPrefillInquiry(null)}/>}/></Routes></main><Footer onNavigateHome={handleNavigateHome} onOpenPortfolio={handleOpenPortfolio} onOpenLibrary={handleOpenLibrary}/></>}
export default function App(){return <BrowserRouter><SiteLayout/></BrowserRouter>}
