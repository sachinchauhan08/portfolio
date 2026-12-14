'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import {
  FiCheck,
  FiCopy,
  FiMic,
  FiMicOff,
  FiMinus,
  FiRotateCcw,
  FiSend,
  FiVolume2,
  FiVolumeX,
  FiX,
} from 'react-icons/fi'
import ScMascot, { type MascotState } from '@/components/ui/ScMascot'
import { buildLocalReply, type PreferredLang } from '@/lib/chatbot/knowledge'
import styles from '@/styles/ui/PortfolioChatbot.module.css'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

interface SpeechRecognitionInstance {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}

interface SpeechRecognitionErrorEvent {
  error?: string
}

interface SpeechRecognitionResultItem {
  isFinal?: boolean
  0?: { transcript?: string }
}

interface SpeechRecognitionResultEvent {
  results: ArrayLike<SpeechRecognitionResultItem>
}

const WELCOME_TEXT =
  "Hey! I'm SC AI — Sachin Chauhan's Personal AI Assistant. Ask me about his skills, projects, experience, or contact info!"

const SUGGESTED_QUESTIONS = [
  'Who is Sachin?',
  'What technologies does he use?',
  'Tell me about his projects.',
  'What are his AI skills?',
  'How can I contact him?',
]

const LANG_OPTIONS: Array<{ id: PreferredLang; label: string; speechCode: string }> = [
  { id: 'auto', label: 'Auto', speechCode: 'en-IN' },
  { id: 'en', label: 'EN', speechCode: 'en-IN' },
  { id: 'gu', label: 'ગુજ', speechCode: 'gu-IN' },
  { id: 'hi', label: 'हिं', speechCode: 'hi-IN' },
]

const noopSubscribe = () => () => { }

function getSpeechRecognitionCtor(): (new () => SpeechRecognitionInstance) | null {
  if (typeof window === 'undefined') return null
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionInstance
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance
  }
  return w.SpeechRecognition || w.webkitSpeechRecognition || null
}

function getVoiceSupportSnapshot(): boolean {
  return Boolean(getSpeechRecognitionCtor())
}

function getVoiceSupportServerSnapshot(): boolean {
  return false
}

function getTtsSupportSnapshot(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

function cleanSpeechText(text: string): string {
  return text
    .replace(/\*\*/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[•*#`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function detectSpeechLang(text: string): string {
  if (/[\u0A80-\u0AFF]/.test(text)) return 'gu-IN'
  if (/[\u0900-\u097F]/.test(text)) return 'hi-IN'
  return 'en-IN'
}

function formatTime(isoOrDate: Date | string): string {
  const d = typeof isoOrDate === 'string' ? new Date(isoOrDate) : isoOrDate
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function createWelcomeMessage(): ChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    content: WELCOME_TEXT,
    timestamp: formatTime(new Date()),
  }
}

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLauncherHovered, setIsLauncherHovered] = useState(false)
  const [introVisible, setIntroVisible] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createWelcomeMessage()])
  const [input, setInput] = useState('')
  const [isInputFocused, setIsInputFocused] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeakingAudio, setIsSpeakingAudio] = useState(false)
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(true)
  const [selectedLang, setSelectedLang] = useState<PreferredLang>('auto')
  const [timedMood, setTimedMood] = useState<MascotState | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const voiceSupported = useSyncExternalStore(
    noopSubscribe,
    getVoiceSupportSnapshot,
    getVoiceSupportServerSnapshot
  )
  const ttsSupported = useSyncExternalStore(
    noopSubscribe,
    getTtsSupportSnapshot,
    getVoiceSupportServerSnapshot
  )

  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null)
  const moodTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isOpenRef = useRef(false)
  const msgIdRef = useRef(0)

  useEffect(() => {
    isOpenRef.current = isOpen
    if (!isOpen) {
      recognitionRef.current?.abort()
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current)
        replyTimerRef.current = null
      }
    }
  }, [isOpen])

  function nextId(prefix: string): string {
    msgIdRef.current += 1
    return `${prefix}-${msgIdRef.current}`
  }

  const scheduleMood = useCallback(
    (
      mood: MascotState,
      durationMs: number,
      nextMood?: MascotState,
      nextDurationMs?: number
    ) => {
      if (moodTimerRef.current) clearTimeout(moodTimerRef.current)
      setTimedMood(mood)
      moodTimerRef.current = setTimeout(() => {
        if (nextMood && nextDurationMs) {
          setTimedMood(nextMood)
          moodTimerRef.current = setTimeout(() => {
            setTimedMood(null)
          }, nextDurationMs)
        } else {
          setTimedMood(null)
        }
      }, durationMs)
    },
    []
  )

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    setIsSpeakingAudio(false)
  }, [])

  const handleGoodbyeClose = useCallback(() => {
    stopSpeaking()
    recognitionRef.current?.abort()
    setIsListening(false)
    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current)
      replyTimerRef.current = null
    }
    setIsLoading(false)
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    scheduleMood('goodbye', 700)
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false)
      setTimedMood(null)
    }, 620)
  }, [scheduleMood, stopSpeaking])

  // Mirror WhatsAppButton offset so floating mascots never overlap during VideoIntro
  useEffect(() => {
    const main = document.querySelector('main[data-home-scroller]')
    if (!main) return

    const updatePosition = () => {
      setIntroVisible(main.scrollTop < main.clientHeight / 2)
    }

    const rafId = requestAnimationFrame(updatePosition)
    main.addEventListener('scroll', updatePosition, { passive: true })
    window.addEventListener('resize', updatePosition)

    return () => {
      cancelAnimationFrame(rafId)
      main.removeEventListener('scroll', updatePosition)
      window.removeEventListener('resize', updatePosition)
    }
  }, [])

  // Auto-scroll conversation
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isLoading, isListening, isOpen])

  // Focus input when opened & close on Escape
  useEffect(() => {
    if (!isOpen) return
    const timer = setTimeout(() => inputRef.current?.focus(), 220)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleGoodbyeClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, handleGoodbyeClose])

  // Cleanup timers, speech synthesis, and speech recognition on unmount
  useEffect(() => {
    return () => {
      recognitionRef.current?.abort()
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
      if (moodTimerRef.current) clearTimeout(moodTimerRef.current)
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current)
    }
  }, [])

  function speakText(text: string) {
    if (!isOpenRef.current) return
    if (!ttsSupported) {
      scheduleMood('speaking', 1900, 'happy', 1200)
      return
    }

    const cleaned = cleanSpeechText(text)
    if (!cleaned) return

    try {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(cleaned)
      utterance.lang =
        selectedLang === 'gu'
          ? 'gu-IN'
          : selectedLang === 'hi'
            ? 'hi-IN'
            : selectedLang === 'en'
              ? 'en-IN'
              : detectSpeechLang(text)
      utterance.rate = 1.02
      utterance.pitch = 1.05

      utterance.onstart = () => {
        setIsSpeakingAudio(true)
      }
      utterance.onend = () => {
        setIsSpeakingAudio(false)
        scheduleMood('happy', 1100)
      }
      utterance.onerror = () => {
        setIsSpeakingAudio(false)
      }

      window.speechSynthesis.speak(utterance)
    } catch {
      setIsSpeakingAudio(false)
      scheduleMood('speaking', 1900, 'happy', 1200)
    }
  }

  function handleOpenChat() {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    setIsOpen(true)
    scheduleMood('entrance', 650, 'welcome', 1800)
  }

  function sendMessage(rawText: string, fromVoice = false) {
    const trimmed = rawText.trim()
    if (!trimmed || isLoading) return

    setErrorMsg(null)
    const userMsg: ChatMessage = {
      id: nextId('user'),
      role: 'user',
      content: trimmed,
      timestamp: formatTime(new Date()),
    }

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsLoading(true)

    if (replyTimerRef.current) clearTimeout(replyTimerRef.current)
    replyTimerRef.current = setTimeout(() => {
      const replyText = buildLocalReply(trimmed, selectedLang)
      const assistantMsg: ChatMessage = {
        id: nextId('assistant'),
        role: 'assistant',
        content: replyText,
        timestamp: formatTime(new Date()),
      }

      setMessages((prev) => [...prev, assistantMsg])
      setIsLoading(false)

      if (fromVoice && voiceOutputEnabled && ttsSupported && isOpenRef.current) {
        speakText(replyText)
      } else {
        scheduleMood('speaking', 1900, 'happy', 1200)
      }
    }, 420)
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    sendMessage(input)
  }

  function handleToggleVoice() {
    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
      return
    }

    const SpeechCtor = getSpeechRecognitionCtor()
    if (!SpeechCtor) return

    stopSpeaking()
    setErrorMsg(null)
    const recognition = new SpeechCtor()
    const activeLangOpt = LANG_OPTIONS.find((l) => l.id === selectedLang)
    recognition.lang = activeLangOpt?.speechCode || 'en-IN'
    recognition.interimResults = true
    recognition.maxAlternatives = 1

    recognition.onresult = (event) => {
      const lastIndex = event.results.length - 1
      const resultItem = event.results[lastIndex]
      const transcript = resultItem?.[0]?.transcript?.trim()
      if (!transcript) return

      setInput(transcript)
      if (resultItem.isFinal) {
        setIsListening(false)
        sendMessage(transcript, true)
      }
    }

    recognition.onerror = (event) => {
      setIsListening(false)
      const errCode = event?.error || ''
      if (errCode === 'aborted') return

      if (errCode === 'not-allowed' || errCode === 'service-not-allowed') {
        setErrorMsg('Microphone permission denied. Please allow mic access in your browser.')
      } else if (errCode === 'no-speech') {
        setErrorMsg('No speech detected. Try speaking again or type your message.')
      } else if (errCode === 'audio-capture') {
        setErrorMsg('No microphone found. Please connect a mic or type your question.')
      } else if (errCode === 'network') {
        setErrorMsg('Voice recognition network unavailable in this browser. Please type your message.')
      } else {
        setErrorMsg('Voice input could not be captured. Please try typing instead.')
      }
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognitionRef.current = recognition
    try {
      setIsListening(true)
      recognition.start()
    } catch {
      setIsListening(false)
      setErrorMsg('Unable to start microphone right now. Please try again.')
    }
  }

  async function handleCopy(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      scheduleMood('happy', 1200)
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev))
      }, 1800)
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  }

  function handleReset() {
    stopSpeaking()
    setMessages([createWelcomeMessage()])
    setErrorMsg(null)
    setInput('')
    scheduleMood('welcome', 1400)
  }

  const stageMascotState: MascotState = isLoading
    ? 'thinking'
    : isSpeakingAudio
      ? 'speaking'
      : timedMood
        ? timedMood
        : isListening || isInputFocused || input.length > 0
          ? 'listening'
          : 'idle'

  const launcherMascotState: MascotState = isLoading
    ? 'thinking'
    : isLauncherHovered
      ? 'welcome'
      : 'idle'

  const statusText = errorMsg
    ? 'Signal Error'
    : stageMascotState === 'thinking'
      ? 'Thinking...'
      : stageMascotState === 'speaking'
        ? 'Speaking...'
        : stageMascotState === 'happy'
          ? 'Happy to help!'
          : stageMascotState === 'goodbye'
            ? 'See you soon!'
            : stageMascotState === 'welcome'
              ? 'Hello there!'
              : isListening
                ? 'Listening...'
                : stageMascotState === 'listening'
                  ? 'Listening attentively'
                  : 'EN · ગુજરાતી · हिंदी'

  const showSuggestions = messages.length <= 1 && !isLoading

  return (
    <>
      {/* SC AI Interactive Console */}
      <section
        className={`${styles.chatPanel} ${isOpen ? styles.chatPanelOpen : ''} ${introVisible ? styles.panelIntroVisible : ''
          }`}
        aria-label="SC AI — Sachin Chauhan's Personal AI Assistant"
        aria-hidden={!isOpen}
      >
        <div className={styles.topAccentBar} aria-hidden="true" />

        {/* Prominent 3D Cartoon Character Stage */}
        <header className={styles.characterStage}>
          <div className={styles.stageGlow} aria-hidden="true" />

          <div className={styles.stageControls}>
            {ttsSupported && (
              <button
                type="button"
                onClick={() => {
                  if (voiceOutputEnabled) stopSpeaking()
                  setVoiceOutputEnabled((prev) => !prev)
                }}
                className={styles.iconBtn}
                aria-label={voiceOutputEnabled ? 'Mute voice replies' : 'Enable voice replies'}
                title={voiceOutputEnabled ? 'Voice replies on' : 'Voice replies muted'}
              >
                {voiceOutputEnabled ? (
                  <FiVolume2 size={13} aria-hidden="true" />
                ) : (
                  <FiVolumeX size={13} aria-hidden="true" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={handleReset}
              className={styles.iconBtn}
              aria-label="New conversation"
              title="New conversation"
            >
              <FiRotateCcw size={13} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                stopSpeaking()
                recognitionRef.current?.abort()
                setIsListening(false)
                setIsLoading(false)
                setIsOpen(false)
              }}
              className={styles.iconBtn}
              aria-label="Minimize SC AI"
              title="Minimize"
            >
              <FiMinus size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleGoodbyeClose}
              className={styles.iconBtn}
              aria-label="Close SC AI"
              title="Close"
            >
              <FiX size={15} aria-hidden="true" />
            </button>
          </div>

          <div className={styles.mascotHeroRow}>
            <ScMascot state={stageMascotState} size="stage" />

            <div className={styles.brandBlock}>
              <div className={styles.brandTitleRow}>
                <h2 className={styles.brandName}>SC AI</h2>
                <span className={styles.onlinePill}>
                  <span className={styles.onlineDot} aria-hidden="true" />
                  <span>Active</span>
                </span>
              </div>
              <p className={styles.brandRole}>Sachin Chauhan&apos;s Personal AI Assistant</p>
              <div className={styles.stageBadgesRow}>
                <span className={styles.moodBadge}>{statusText}</span>
                <div className={styles.langSwitch} role="group" aria-label="Select assistant language">
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedLang(opt.id)}
                      className={`${styles.langBtn} ${
                        selectedLang === opt.id ? styles.langBtnActive : ''
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Conversation Area Below Character */}
        <div className={styles.messagesArea} data-inner-scroll>
          {messages.map((msg) => {
            const isBot = msg.role === 'assistant'
            const isCopied = copiedId === msg.id

            return (
              <div
                key={msg.id}
                className={`${styles.messageRow} ${isBot ? styles.messageRowBot : styles.messageRowUser
                  }`}
              >
                <div
                  className={`${styles.bubble} ${isBot ? styles.bubbleBot : styles.bubbleUser
                    }`}
                >
                  <p className={styles.messageText}>{msg.content}</p>

                  <div className={styles.metaRow}>
                    <span className={styles.timestamp}>{msg.timestamp}</span>
                    {isBot && (
                      <div className={styles.msgActions}>
                        {ttsSupported && (
                          <button
                            type="button"
                            onClick={() => speakText(msg.content)}
                            className={styles.copyBtn}
                            aria-label="Speak AI response"
                            title="Listen"
                          >
                            <FiVolume2 size={11} aria-hidden="true" />
                            <span>Speak</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => void handleCopy(msg.id, msg.content)}
                          className={styles.copyBtn}
                          aria-label="Copy AI response"
                          title="Copy response"
                        >
                          {isCopied ? (
                            <>
                              <FiCheck size={11} aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <FiCopy size={11} aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}

          {isLoading && (
            <div className={`${styles.messageRow} ${styles.messageRowBot}`}>
              <div className={`${styles.bubble} ${styles.bubbleBot} ${styles.thinkingBubble}`}>
                <span className={styles.typingDot} />
                <span className={styles.typingDot} />
                <span className={styles.typingDot} />
                <span className={styles.thinkingText}>SC AI is thinking...</span>
              </div>
            </div>
          )}

          {showSuggestions && (
            <div className={styles.suggestionsWrap} aria-label="Suggested questions">
              {SUGGESTED_QUESTIONS.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => void sendMessage(question)}
                  className={styles.suggestionChip}
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          {errorMsg && (
            <div className={styles.errorBanner} role="alert">
              {errorMsg}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Voice Waveform when listening */}
        {isListening && (
          <div className={styles.voiceWaveBar} aria-live="polite">
            <div className={styles.waveform}>
              <span className={styles.waveSlice} />
              <span className={styles.waveSlice} />
              <span className={styles.waveSlice} />
              <span className={styles.waveSlice} />
              <span className={styles.waveSlice} />
            </div>
            <span className={styles.voicePrompt}>Listening... speak now</span>
          </div>
        )}

        {/* Premium Input Area */}
        <form onSubmit={handleSubmit} className={styles.inputBar}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setIsInputFocused(true)}
            onBlur={() => setIsInputFocused(false)}
            placeholder="Ask SC AI in English, ગુજરાતી, or हिंदी..."
            maxLength={600}
            disabled={isLoading}
            className={styles.input}
            aria-label="Message SC AI"
          />

          {voiceSupported && (
            <button
              type="button"
              onClick={handleToggleVoice}
              disabled={isLoading}
              className={`${styles.micBtn} ${isListening ? styles.micBtnActive : ''}`}
              aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
              title={isListening ? 'Stop listening' : 'Voice input'}
            >
              {isListening ? (
                <FiMicOff size={15} aria-hidden="true" />
              ) : (
                <FiMic size={15} aria-hidden="true" />
              )}
            </button>
          )}

          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={styles.sendBtn}
            aria-label="Send message"
          >
            <FiSend size={15} aria-hidden="true" />
          </button>
        </form>
      </section>

      {/* Floating 3D Mascot Launcher */}
      <button
        type="button"
        onClick={() => (isOpen ? handleGoodbyeClose() : handleOpenChat())}
        onMouseEnter={() => setIsLauncherHovered(true)}
        onMouseLeave={() => setIsLauncherHovered(false)}
        className={`${styles.mascotLauncher} ${introVisible ? styles.introVisible : ''}`}
        aria-label={isOpen ? 'Close SC AI Assistant' : 'Chat with SC AI Assistant'}
        aria-expanded={isOpen}
      >
        <ScMascot state={launcherMascotState} size="launcher" />
        {!isOpen && (
          <span className={styles.launcherTooltip} aria-hidden="true">
            Sachin&apos;s Personal AI Assistant
          </span>
        )}
      </button>
    </>
  )
}
