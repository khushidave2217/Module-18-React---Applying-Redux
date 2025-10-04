import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import CounterStore from './CounterRedux/CounterStore.js'
import RtkUserStore from './Rtkcrud/RtkUserStore.js' 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={RtkUserStore}>
      <App />
    </Provider>
  </StrictMode>,
)
