import { Link } from 'react-router'
import { ROUTES } from '@/core'
import { MessageInput } from '@/features/chat/components/MessageInput'
import { MessageList } from '@/features/chat/components/MessageList'
import { useChat } from '@/features/chat/hooks/useChat'
import styles from './ChatPage.module.scss'

export function ChatPage() {
  const { messages, error, isPending, activeAgent, sendMessage, clearMessages } =
    useChat()

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Authoring chat</h1>
        <p className={styles.subtitle}>
          Draft curriculum, lessons, and assessments with an optional agent context.
        </p>
        {activeAgent ? (
          <p className={styles.agentBanner}>
            Active agent: <strong>{activeAgent.name}</strong> (v
            {activeAgent.promptVersion}) ·{' '}
            <Link to={ROUTES.agents}>Change agent</Link>
          </p>
        ) : (
          <p className={styles.agentBanner}>
            No agent selected —{' '}
            <Link to={ROUTES.agents}>choose a course agent</Link> to scope replies.
          </p>
        )}
      </header>

      <section className={styles.panel}>
        <MessageList messages={messages} />
        {error ? <p className={styles.error}>{error}</p> : null}
        <MessageInput
          disabled={isPending}
          onSend={sendMessage}
          onClear={clearMessages}
        />
      </section>
    </div>
  )
}
