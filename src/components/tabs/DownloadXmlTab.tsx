import React, {useState} from 'react'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import LinearProgress from '@mui/material/LinearProgress'
import { apiGet } from '../../api'
import { validateIds, formatLog, saveCheckpoint, clearCheckpoint, downloadBlob } from '../../utils'

export default function DownloadXmlTab(){
  const [idsText,setIdsText]=useState('')
  const [logs,setLogs]=useState<string[]>([])
  const [progress,setProgress]=useState(0)
  function appendLog(t:string){ setLogs(s=>[...s, formatLog(t)]) }

  async function run(){
    appendLog('Iniciando download XML...')
    const all = idsText.split('\n').map(s=>s.trim()).filter(Boolean)
    const { valid, invalid } = validateIds(all)
    invalid.forEach(i=>appendLog('ID inválido: '+i))
    for(let i=0;i<valid.length;i++){
      const idn = valid[i]; appendLog(`GET /nfse/xml/${idn}`)
      try{
        const r = await apiGet(`/nfse/xml/${idn}`)
        if(r.status===200||r.status===202){ downloadBlob(r.data as Blob, `${idn}.xml`); appendLog(`XML salvo: ${idn}.xml`) }
        else appendLog(`Erro ${r.status}`)
      }catch(e){ appendLog('Erro: '+String(e)) }
      setProgress(Math.round(((i+1)/valid.length)*100))
      saveCheckpoint('download_xml', i+1)
    }
    appendLog('Download XML finalizado'); clearCheckpoint('download_xml')
  }

  async function handleFile(e:React.ChangeEvent<HTMLInputElement>){
    const f = e.target.files?.[0]; if(f) setIdsText(await f.text())
  }

  return (
    <Stack spacing={2}>
      <TextField label="IDs (uma por linha)" multiline minRows={6} value={idsText} onChange={e=>setIdsText(e.target.value)} />
      <Stack direction="row" spacing={1}>
        <Button variant="outlined" component="label">Selecionar arquivo<input type="file" hidden accept=".txt" onChange={handleFile} /></Button>
        <Button variant="contained" color="primary" onClick={run}>Baixar XMLs</Button>
      </Stack>
      <LinearProgress variant="determinate" value={progress} />
      <TextField label="Logs" multiline minRows={8} value={logs.join('\n')} InputProps={{readOnly:true}} />
    </Stack>
  )
}
