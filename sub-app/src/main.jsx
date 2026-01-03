import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

let root = null

// 支持 wujie 微前端框架
if (window.__POWERED_BY_WUJIE__) {
  window.__WUJIE_MOUNT = () => {
    const container = document.getElementById('root')
    root = createRoot(container)
    root.render(
      <StrictMode>
        <App />
      </StrictMode>
    )
  }
  window.__WUJIE_UNMOUNT = () => {
    if (root) {
      root.unmount()
      root = null
    }
  }
} else {
  // 独立运行
  root = createRoot(document.getElementById('root'))
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  )
}
