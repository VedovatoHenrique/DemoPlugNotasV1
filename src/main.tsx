import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import './styles.css'

const theme = createTheme({
  palette: {
    primary: { main: '#1e40af' },
    secondary: { main: '#10b981' },
    background: { default: '#f5f8fb', paper: '#fff' },
  }
})

createRoot(document.getElementById('root')!).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <App />
  </ThemeProvider>
)
