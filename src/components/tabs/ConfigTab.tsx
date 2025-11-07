import React, {useState} from 'react'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import { getApiConfig, setApiConfig } from '../../utils'

export default function ConfigTab(){
  const cfg = getApiConfig()
  const [apiKey,setApiKey] = useState(cfg.apiKey || '')
  const [baseUrl,setBaseUrl] = useState(cfg.baseUrl || 'https://api.plugnotas.com.br')
  const [timeout,setTimeoutV] = useState(cfg.timeout || 30)

  function save(){
    if(!apiKey) return alert('Informe a X-API-Key')
    setApiConfig({ apiKey, baseUrl, timeout: Number(timeout) })
    alert('Configurações salvas em localStorage.')
  }

  return (
    <Stack spacing={2}>
      <TextField label="X-API-Key" value={apiKey} onChange={e=>setApiKey(e.target.value)} fullWidth />
      <TextField label="API Base URL" value={baseUrl} onChange={e=>setBaseUrl(e.target.value)} fullWidth />
      <TextField label="Timeout (segundos)" type="number" value={timeout as any} onChange={e=>setTimeoutV(Number((e.target as HTMLInputElement).value))} />
      <Button variant="contained" color="primary" onClick={save}>Salvar</Button>
    </Stack>
  )
}
