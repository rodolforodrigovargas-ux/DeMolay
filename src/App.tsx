import { useState } from 'react'
import { Header } from './components/Header'
import { MainMenu } from './components/MainMenu'
import { CeremonyWorkspace } from './components/CeremonyWorkspace'
import { ceremonies } from './data/ceremonies'
import type { Ceremony } from './types/ceremony'

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [selectedCeremony, setSelectedCeremony] = useState<Ceremony | null>(null)

  return <div className={darkMode ? 'app dark' : 'app light'}><Header darkMode={darkMode} onToggleTheme={() => setDarkMode((current) => !current)} />{selectedCeremony ? <CeremonyWorkspace ceremony={selectedCeremony} onBack={() => setSelectedCeremony(null)} /> : <MainMenu ceremonies={ceremonies} onSelect={setSelectedCeremony} />}</div>
}

export default App
