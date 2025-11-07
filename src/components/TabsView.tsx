import React, {useState} from 'react'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import ConfigTab from './tabs/ConfigTab'
import RegerarPdfTab from './tabs/RegerarPdfTab'
import DownloadPdfTab from './tabs/DownloadPdfTab'
import DownloadXmlTab from './tabs/DownloadXmlTab'
import InterromperTab from './tabs/InterromperTab'
import SincronizarTab from './tabs/SincronizarTab'

const TAB_NAMES = ['Configurações','Re-gerar PDF','Download PDF','Download XML','Interromper ID','Sincronizar ID']

export default function TabsView(){
  const [active,setActive] = useState(0)
  return (
    <div>
      <Stack direction="row" spacing={1} sx={{mb:2, flexWrap:'wrap'}}>
        {TAB_NAMES.map((t,i)=>(
          <Button key={t} variant={active===i?'contained':'outlined'} color={active===i?'primary':'inherit'} onClick={()=>setActive(i)}>
            {t}
          </Button>
        ))}
      </Stack>
      <div>
        {active===0 && <ConfigTab/>}
        {active===1 && <RegerarPdfTab/>}
        {active===2 && <DownloadPdfTab/>}
        {active===3 && <DownloadXmlTab/>}
        {active===4 && <InterromperTab/>}
        {active===5 && <SincronizarTab/>}
      </div>
    </div>
  )
}
