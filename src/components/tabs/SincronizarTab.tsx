import React, {useState} from 'react'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import { apiPost } from '../../api'
import { validateIds, formatLog, saveCheckpoint } from '../../utils'

export default function SincronizarTab(){
  const [idsText,setIdsText]=useState('')
  const [logs,setLogs]=useState<string[]>([])
  function appendLog(t:string){ setLogs(s=>[...s, formatLog(t)]) }

  async function run(){
    appendLog('Iniciando Sincronizar...')
    const all = idsText.split('\n').map(s=>s.trim()).filter(Boolean)
    const { valid, invalid } = validateIds(all)
    invalid.forEach(i=>appendLog('ID inválido: '+i))
    for(let i=0;i<valid.length;i+=50){
      const chunk = valid.slice(i,i+50)
      appendLog(`POST /nfse/sincronizar (len=${chunk.length})`)
      try{
        const r = await apiPost(`/nfse/sincronizar`, chunk)
        if(r.status===200||r.status===202) appendLog('Bloco sincronizado')
        else appendLog('Erro bloco: '+r.status)
      }catch(e){ appendLog('Exceção: '+String(e)) }
      saveCheckpoint('sincronizar', i+chunk.length)
    }
    appendLog('Sincronizar finalizado')
  }

  async function handleFile(e:React.ChangeEvent<HTMLInputElement>){
    const f = e.target.files?.[0]; if(f) setIdsText(await f.text())
  }

  return (
    <Stack spacing={2}>
      <TextField label="IDs (uma por linha)" multiline minRows={6} value={idsText} onChange={e=>setIdsText(e.target.value)} />
      <Stack direction="row" spacing={1}>
        <Button variant="outlined" component="label">Selecionar arquivo<input type="file" hidden accept=".txt" onChange={handleFile} /></Button>
        <Button variant="contained" color="primary" onClick={run}>Sincronizar IDs</Button>
      </Stack>
      <TextField label="Logs" multiline minRows={8} value={logs.join('\n')} InputProps={{readOnly:true}} />
    </Stack>
  )
}
