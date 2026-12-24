import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import './App.css'

// 路由级懒加载：首屏只加载当前页面，其余页面按需拆包
const HomePage = lazy(() => import('./pages/HomePage'))
const LiuyaoPage = lazy(() => import('./pages/LiuyaoPage'))
const DivinationPage = lazy(() => import('./pages/DivinationPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const HistoryPage = lazy(() => import('./pages/HistoryPage'))

function App() {
  return (
    <Router>
      <Layout>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/liuyao" element={<LiuyaoPage />} />
            <Route path="/divination" element={<DivinationPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  )
}

export default App
