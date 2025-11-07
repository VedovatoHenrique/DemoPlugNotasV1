import React, {useState, useRef} from 'react'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import LinearProgress from '@mui/material/LinearProgress'
import TextField from '@mui/material/TextField'
import { apiGet, apiPost } from '../../api'
import { validateIds, formatLog, saveCheckpoint, loadCheckpoint, clearCheckpoint, downloadBlob } from '../../utils'

export default function RegerarPdfTab(){
  const [idsText,setIdsText] = useState('')
  const [logs,setLogs] = useState<string[]>([])
  const [progress,setProgress] = useState(0)
  const [autoDownload,setAutoDownload] = useState(true)
  const controllerRef = useRef<AbortController | null>(null)

  function appendLog(l:string){ setLogs(s=>[...s, formatLog(l)]) }

  async function run(fromIndex=0){
    appendLog('Iniciando re-geração...')
    const all = idsText.split('\n').map(s=>s.trim()).filter(Boolean)
    const { valid, invalid } = validateIds(all)
    invalid.forEach(i=>appendLog('ID inválido: '+i))
    if(valid.length===0){ appendLog('Nenhum ID válido'); return }
    controllerRef.current = new AbortController()
    for(let i=fromIndex;i<valid.length;i++){
      if(controllerRef.current.signal.aborted){ appendLog('Execução abortada'); saveCheckpoint('regerar_pdf', i); return }
      const idn = valid[i]
      appendLog(`POST /nfse/pdf/${idn}`)
      try{
        const r = await apiPost(`/nfse/pdf/${idn}`, undefined)
        if(r.status===200||r.status===202){
          appendLog(`Re-gerado: ${idn}`)
          if(autoDownload){
            const g = await apiGet(`/nfse/pdf/${idn}`)
            if(g.status===200||g.status===202){ downloadBlob(g.data as Blob, `${idn}.pdf`); appendLog(`PDF baixado: ${idn}.pdf`) }
            else appendLog(`Falha ao baixar ${idn} (status ${g.status})`)
          }
        } else appendLog(`Erro re-gerar ${idn} (status ${r.status})`)
      }catch(e){ appendLog('Exceção: '+String(e)) }
      setProgress(Math.round(((i+1)/valid.length)*100))
      saveCheckpoint('regerar_pdf', i+1)
    }
    appendLog('Re-geração finalizada')
    clearCheckpoint('regerar_pdf')
  }

  function start(){ run(0) }
  function stop(){ controllerRef.current?.abort(); appendLog('Parando...') }
  function resume(){ const cp = loadCheckpoint('regerar_pdf'); if(cp?.index!=null) run(cp.index as number) ; appendLog('Nenhum checkpoint') }
  function clearLogs(){ setLogs([]) }

  async function handleFile(e:React.ChangeEvent<HTMLInputElement>){
    const f = e.target.files?.[0]; if(!f) return; setIdsText(await f.text())
  }

  return (
    <Stack spacing={2}>
      <TextField label="IDs (uma por linha)" multiline minRows={6} value={idsText} onChange={e=>setIdsText(e.target.value)} />
      <Stack direction="row" spacing={1} alignItems="center">
        <Button variant="outlined" component="label">Selecionar arquivo<input type="file" hidden accept=".txt" onChange={handleFile} /></Button>
        <FormControlLabel control={<Checkbox checked={autoDownload} onChange={e=>setAutoDownload(e.target.checked)} />} label="Baixar PDFs após re-geração" />
      </Stack>
      <Stack direction="row" spacing={1}>
        <Button variant="contained" color="success" onClick={start}>Executar</Button>
        <Button variant="contained" color="error" onClick={stop}>Parar</Button>
        <Button variant="contained" color="warning" onClick={resume}>Retomar</Button>
        <Button variant="outlined" onClick={clearLogs}>Limpar Logs</Button>
      </Stack>
      <LinearProgress variant="determinate" value={progress} />
      <TextField label="Logs" multiline minRows={8} value={logs.join('\n')} InputProps={{readOnly:true}} />
    </Stack>
  )
}
