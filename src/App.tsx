import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { DemoBackgroundPaths } from "./components/demo"
import Home from './pages/Home'
import Login from './pages/Login'
import Agent from './pages/Agent'
import Voice from './pages/Voice'
import Insights from './pages/Insights'
import Browser from './pages/Browser'
import Demo from './pages/Demo'
import Careers from './pages/Careers'

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/agent-cortex" element={<Agent />} />
      <Route path="/voice-experience" element={<Voice />} />
      <Route path="/insights" element={<Insights />} />
      <Route path="/browser-agent" element={<Browser />} />
      <Route path="/demo" element={<Demo />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/paths" element={<DemoBackgroundPaths />} />
    </Routes>
    </>
  )
}
