'use client'

import {
  SiAngular,
  SiClaude,
  SiCloudflare,
  SiDocker,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiGoogle,
  SiGooglecloud,
  SiGooglegemini,
  SiHuggingface,
  SiJavascript,
  SiLangchain,
  SiLinux,
  SiMake,
  SiNestjs,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiOllama,
  SiOpenai,
  SiPerplexity,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si'
import { FaAws, FaMicrosoft } from 'react-icons/fa'
import { VscVscode } from 'react-icons/vsc'
import {
  FiActivity,
  FiBox,
  FiCompass,
  FiCpu,
  FiGitMerge,
  FiHeart,
  FiLayers,
  FiPlay,
  FiTerminal,
  FiZap,
} from 'react-icons/fi'

const REACT_ICON_MAP = {
  OpenAI: SiOpenai,
  ChatGPT: SiOpenai,
  'Google Gemini': SiGooglegemini,
  Claude: SiClaude,
  Perplexity: SiPerplexity,
  'Hugging Face': SiHuggingface,
  Ollama: SiOllama,
  LangChain: SiLangchain,
  'Google AI Studio': SiGoogle,
  'GitHub Copilot': SiGithubcopilot,
  AWS: FaAws,
  'Google Cloud Platform (GCP)': SiGooglecloud,
  'Microsoft Azure': FaMicrosoft,
  Vercel: SiVercel,
  Netlify: SiNetlify,
  Cloudflare: SiCloudflare,
  Firebase: SiFirebase,
  Supabase: SiSupabase,
  Docker: SiDocker,
  'React.js': SiReact,
  'Next.js': SiNextdotjs,
  Angular: SiAngular,
  'React Native': SiReact,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  'Node.js': SiNodedotjs,
  NestJS: SiNestjs,
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  'Tailwind CSS': SiTailwindcss,
  Git: SiGit,
  GitHub: SiGithub,
  'VS Code': VscVscode,
  Postman: SiPostman,
  Figma: SiFigma,
  Make: SiMake,
  Linux: SiLinux,
}

function CustomBrandSvg({ name, size = 14 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': true,
  }

  switch (name) {
    case 'Antigravity':
      return (
        <svg {...common}>
          <path
            d="M12 3L4.5 20h3.3l1.6-3.8h5.2L16.2 20h3.3L12 3zm-1.4 10.2L12 9.6l1.4 3.6h-2.8z"
            fill="currentColor"
          />
          <circle cx="18.5" cy="5.5" r="2" fill="currentColor" opacity="0.7" />
        </svg>
      )
    case 'Cursor':
      return (
        <svg {...common}>
          <path
            d="M12 2L20.5 7v10L12 22l-8.5-5V7L12 2z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M12 2v10m0 0l8.5-5M12 12l-8.5-5m8.5 5v10"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.7"
          />
        </svg>
      )
    case 'Grok':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M6.5 17.5L17.5 6.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'DeepSeek':
      return (
        <svg {...common}>
          <path
            d="M4 13.5c2.2-4.2 6.8-6.5 11.5-5.2 2.2.6 3.8 2 4.5 3.7-1.8-.3-3.4.3-4.6 1.5-1.5 1.5-1.8 3.6-3.9 4.5-2.8 1.2-6-.6-7.5-4.5z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="14.5" cy="11" r="1.1" fill="currentColor" />
        </svg>
      )
    case 'v0':
      return (
        <svg {...common}>
          <path
            d="M3.5 7.5l4.2 9 4.2-9M14.5 8.5h4a2 2 0 012 2v3a2 2 0 01-2 2h-4a2 2 0 01-2-2v-3a2 2 0 012-2z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'n8n':
      return (
        <svg {...common}>
          <circle cx="5.5" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12.5" cy="7.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="18.5" cy="15.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M7.6 11.2l2.8-2.4m3.9-.2l2.7 4.9"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )
    default:
      return null
  }
}

const FALLBACK_ICON_MAP = {
  RAG: FiLayers,
  'AI Agents': FiCpu,
  Windsurf: FiCompass,
  Cline: FiTerminal,
  Continue: FiPlay,
  'Bolt.new': FiZap,
  Lovable: FiHeart,
  'CI/CD': FiGitMerge,
}

const BRAND_COLORS = {
  OpenAI: '#10A37F',
  ChatGPT: '#10A37F',
  'Google Gemini': '#4285F4',
  Claude: '#D97757',
  Perplexity: '#20B2AA',
  'Hugging Face': '#FFD21E',
  LangChain: '#1C3C3C',
  'Google AI Studio': '#4285F4',
  AWS: '#FF9900',
  'Google Cloud Platform (GCP)': '#4285F4',
  'Microsoft Azure': '#0078D4',
  Cloudflare: '#F38020',
  Firebase: '#FFCA28',
  Supabase: '#3ECF8E',
  Docker: '#2496ED',
  'React.js': '#61DAFB',
  'React Native': '#61DAFB',
  Angular: '#DD0031',
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  'Node.js': '#339933',
  NestJS: '#E0234E',
  PostgreSQL: '#4169E1',
  Prisma: '#5A67D8',
  'Tailwind CSS': '#06B6D4',
  Git: '#F05032',
  'VS Code': '#007ACC',
  Postman: '#FF6C37',
  Figma: '#F24E1E',
}

/**
 * Renders the brand icon for a technology name, falling back to a clean custom SVG or Feather glyph.
 */
export default function SkillBrandIcon({ name, size = 14, className, colored = false }) {
  const brandColor = colored ? BRAND_COLORS[name] : undefined

  const ReactIcon = REACT_ICON_MAP[name]
  if (ReactIcon) {
    return <ReactIcon size={size} color={brandColor} className={className} aria-hidden="true" />
  }

  const customSvg = CustomBrandSvg({ name, size })
  if (customSvg) {
    return <span className={className} aria-hidden="true">{customSvg}</span>
  }

  const FallbackIcon = FALLBACK_ICON_MAP[name] || FiActivity || FiBox
  return <FallbackIcon size={size} color={brandColor} className={className} aria-hidden="true" />
}
