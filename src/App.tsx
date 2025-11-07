import React from 'react'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import TabsView from './components/TabsView'
import './styles.css'

export default function App(){
  return (
    <Container className="app-wrap">
      <Box className="header">
        <Typography variant="h5" component="h1" color="primary">Demo PlugNotas (Web)</Typography>
        <Typography variant="body2" color="textSecondary">Demo para utilização de métodos do PlugNotas</Typography>
      </Box>
      <Box className="card">
        <TabsView />
      </Box>
      <Box className="footer">Demo PlugNotas • Web version</Box>
    </Container>
  )
}
