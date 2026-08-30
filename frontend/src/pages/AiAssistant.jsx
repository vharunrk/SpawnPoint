import PromptPanel from '../components/ai/PromptPanel.jsx'
import PageHeader from '../components/common/PageHeader.jsx'

function AiAssistant() {
  return (
    <>
      <PageHeader
        eyebrow="AI Tools"
        title="BOT Stuff"
        description="Your personal JARVIS for all related AI stuff. IYKYK."
      />
      <PromptPanel />
    </>
  )
}

export default AiAssistant
