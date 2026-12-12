import profileData from '@/data/profile.json'
import { SITE_URL } from '@/lib/siteConfig'

export type PreferredLang = 'auto' | 'en' | 'gu' | 'hi'
export type ResolvedLang = 'en' | 'gu' | 'hi'

function detectLanguage(text: string, preferred: PreferredLang = 'auto'): ResolvedLang {
  if (preferred !== 'auto') return preferred
  if (/[\u0A80-\u0AFF]/.test(text)) return 'gu'
  if (/[\u0900-\u097F]/.test(text)) return 'hi'

  const lower = text.toLowerCase()
  if (/\b(kem cho|su|shu|chhe|che|tame|maru|karo|batavo|sampark)\b/.test(lower)) {
    return 'gu'
  }
  if (/\b(namaste|kaise|kya|kaun|hai|hain|batao|aap|tum|kaha)\b/.test(lower)) {
    return 'hi'
  }
  return 'en'
}

function findMatchingProject(q: string) {
  const projects = profileData.projects || []
  return projects.find((p) => {
    const title = p.title.toLowerCase()
    const slug = p.slug.toLowerCase()
    if (q.includes(title) || q.includes(slug)) return true
    if (slug.includes('golddesk') && q.includes('golddesk')) return true
    if (slug.includes('voice') && (q.includes('voice') || q.includes('call center'))) return true
    if (slug.includes('quickhub') && q.includes('quickhub')) return true
    if (slug.includes('vetwise') && q.includes('vetwise')) return true
    if (slug.includes('hospital') && (q.includes('hospital') || q.includes('hms'))) return true
    if (slug.includes('hws') && (q.includes('hws') || q.includes('health wealth'))) return true
    return false
  })
}

/**
 * 100% frontend keyword & intent-matching knowledge engine
 * sourced strictly from verified data in data/profile.json.
 */
export function buildLocalReply(
  userMessage: string,
  preferredLang: PreferredLang = 'auto'
): string {
  const q = userMessage.toLowerCase().trim()
  const lang = detectLanguage(userMessage, preferredLang)

  // 1. Specific project match
  const matchedProject = findMatchingProject(q)
  if (matchedProject) {
    const techList = (matchedProject.tech || []).join(', ')
    const features = (matchedProject.features || []).map((f) => `• ${f}`).join('\n')
    const live = matchedProject.link ? `\nLive URL: ${matchedProject.link}` : ''
    return `${matchedProject.title} (${matchedProject.type})\n${matchedProject.desc}\n\nTech Stack: ${techList}\nKey Features:\n${features}${live}`
  }

  // 2. Contact / GitHub / Portfolio / Socials
  if (
    /(contact|email|mail|phone|call|whatsapp|hire|reach|connect|linkedin|github|portfolio|website|resume|cv|સંપર્ક|ફોન|ઈમેલ|संपर्क|ईमेल|फोन)/.test(
      q
    )
  ) {
    if (lang === 'gu') {
      return `તમે સચિન ચૌહાણનો સીધો સંપર્ક કરી શકો છો:\n• Email: ${profileData.email}\n• Phone / WhatsApp: ${profileData.phone}\n• GitHub: https://github.com/sachinchauhan08\n• LinkedIn: https://linkedin.com/in/sachinchauhan08\n• Portfolio: ${SITE_URL}\n• Availability: ${profileData.availabilityLabel} (${profileData.location.availability})`
    }
    if (lang === 'hi') {
      return `आप सचिन चौहान से सीधे संपर्क कर सकते हैं:\n• Email: ${profileData.email}\n• Phone / WhatsApp: ${profileData.phone}\n• GitHub: https://github.com/sachinchauhan08\n• LinkedIn: https://linkedin.com/in/sachinchauhan08\n• Portfolio: ${SITE_URL}\n• Availability: ${profileData.availabilityLabel} (${profileData.location.availability})`
    }
    return `You can reach Sachin Chauhan directly:\n• Email: ${profileData.email}\n• Phone / WhatsApp: ${profileData.phone}\n• GitHub: https://github.com/sachinchauhan08\n• LinkedIn: https://linkedin.com/in/sachinchauhan08\n• Portfolio: ${SITE_URL}\n• Availability: ${profileData.availabilityLabel} (${profileData.location.availability})`
  }

  // 3. Cloud & Infrastructure
  if (/(cloud|aws|azure|gcp|vercel|netlify|cloudflare|firebase|supabase|docker|infra)/.test(q)) {
    if (lang === 'gu') {
      return `સચિનના Cloud અને Infrastructure સ્કિલ્સ:\n• Hands-on: AWS (CloudFront CDN), Microsoft Azure, Vercel\n• Exploring: Google Cloud Platform (GCP), Netlify, Cloudflare, Firebase, Supabase, Docker`
    }
    if (lang === 'hi') {
      return `सचिन के Cloud और Infrastructure स्किल्स:\n• Hands-on: AWS (CloudFront CDN), Microsoft Azure, Vercel\n• Exploring: Google Cloud Platform (GCP), Netlify, Cloudflare, Firebase, Supabase, Docker`
    }
    return `Sachin's Cloud & Infrastructure stack:\n• Hands-on: AWS (CloudFront CDN), Microsoft Azure, Vercel\n• Exploring: Google Cloud Platform (GCP), Netlify, Cloudflare, Firebase, Supabase, Docker`
  }

  // 4. AI Skills & AI Tools
  if (
    /(ai|llm|openai|gemini|claude|agent|gpt|langchain|rag|deepseek|ollama|cursor|antigravity|copilot)/.test(
      q
    )
  ) {
    if (lang === 'gu') {
      return `સચિન પાસે AI અને LLM ટેક્નોલોજીમાં OpenAI (GPT-4 APIs), ChatGPT, Google Gemini, Claude અને AI Agents સાથેનો પ્રેક્ટિકલ અનુભવ છે.\n\nAI Dev Tools: Antigravity, Cursor, GitHub Copilot.\nCurrently Exploring: LangChain, RAG, DeepSeek, Ollama, Hugging Face, Grok અને Perplexity.`
    }
    if (lang === 'hi') {
      return `सचिन के पास OpenAI (GPT-4 APIs), ChatGPT, Google Gemini, Claude और AI Agents का व्यावहारिक अनुभव है।\n\nAI Dev Tools: Antigravity, Cursor, GitHub Copilot.\nCurrently Exploring: LangChain, RAG, DeepSeek, Ollama, Hugging Face, Grok और Perplexity.`
    }
    return `Sachin's AI & LLM capabilities:\n• Hands-on: OpenAI (GPT-4 APIs), ChatGPT, Google Gemini, Claude, AI Agents\n• AI Dev Tools: Antigravity, Cursor, GitHub Copilot\n• Currently Exploring: DeepSeek, Grok, Perplexity, Hugging Face, Ollama, LangChain, RAG, Google AI Studio, Windsurf, Cline, v0, Bolt.new, Lovable`
  }

  // 5. All Projects Overview
  if (/(project|portfolio|built|build|app|apps|erp|crm|saas|પ્રોજેક્ટ|प्रोजेक्ट)/.test(q)) {
    const projectList = (profileData.projects || [])
      .map((p) => `• ${p.title} (${p.type}) — ${p.subtitle}`)
      .join('\n')
    if (lang === 'gu') {
      return `સચિનના મુખ્ય પ્રોજેક્ટ્સ:\n${projectList}\n\nકોઈપણ પ્રોજેક્ટ (જેમ કે GoldDesk, AI Voice Center, અથવા QuickHub AI) વિશે વિગતવાર જાણવા તેનું નામ પૂછો!`
    }
    if (lang === 'hi') {
      return `सचिन के प्रमुख प्रोजेक्ट्स:\n${projectList}\n\nकिसी भी प्रोजेक्ट (जैसे GoldDesk, AI Voice Center, या QuickHub AI) के बारे में विस्तार से जानने के लिए उसका नाम पूछें!`
    }
    return `Here are Sachin's 6 portfolio projects:\n${projectList}\n\nAsk about any project by name (e.g., GoldDesk, AI Voice Center, QuickHub AI, VetWise, Hospital Management System, or HWS) for full details!`
  }

  // 6. Technologies & Full Stack Skills
  if (
    /(tech|technolog|skill|stack|framework|language|frontend|backend|database|react|next|angular|nest|node|python|postgres|ટેક્નોલોજી|સ્કિલ|स्किल|टेक्नोलॉजी)/.test(
      q
    )
  ) {
    if (lang === 'gu') {
      return `સચિનનો ટેક્નોલોજી સ્ટેક:\n• Frontend: React.js, Next.js, Angular, TypeScript, JavaScript, Tailwind CSS\n• Backend & Data: Node.js, NestJS, Python, FastAPI, PostgreSQL\n• AI & Automation: OpenAI, Google Gemini, Claude, AI Agents, n8n\n• Cloud & Tools: AWS, Microsoft Azure, Vercel, Git, GitHub, Postman`
    }
    if (lang === 'hi') {
      return `सचिन का टेक्नोलॉजी स्टैक:\n• Frontend: React.js, Next.js, Angular, TypeScript, JavaScript, Tailwind CSS\n• Backend & Data: Node.js, NestJS, Python, FastAPI, PostgreSQL\n• AI & Automation: OpenAI, Google Gemini, Claude, AI Agents, n8n\n• Cloud & Tools: AWS, Microsoft Azure, Vercel, Git, GitHub, Postman`
    }
    return `Sachin's core technology stack:\n• Frontend: React.js, Next.js, Angular, TypeScript, JavaScript, Tailwind CSS\n• Backend & Data: Node.js, NestJS, Python, FastAPI, PostgreSQL\n• AI & Automation: OpenAI, Google Gemini, Claude, AI Agents, n8n\n• Cloud & Dev Tools: AWS, Microsoft Azure, Vercel, Git, GitHub, VS Code, Postman`
  }

  // 7. Work Experience & Education
  if (
    /(experience|work|job|company|woyce|education|degree|bca|mca|university|college|cgpa|અનુભવ|શિક્ષણ|अनुभव|शिक्षा)/.test(
      q
    )
  ) {
    if (lang === 'gu') {
      return `અનુભવ:\n• Software Engineer — Woyce Technologies and Services Pvt Ltd (July 2023 – July 2026): 5 વેબ એપ્લિકેશન્સ (HWS, QuickHub AI, VetWise, Hospital Management System, Woyce AI) પર કામ કર્યું.\n\nશિક્ષણ:\n• MCA — RK University, School of Engineering, Rajkot (2021–2022, CGPA: 8.0)\n• BCA — Atmiya University, Rajkot (2019–2021, CGPA: 7.0)`
    }
    if (lang === 'hi') {
      return `अनुभव:\n• Software Engineer — Woyce Technologies and Services Pvt Ltd (July 2023 – July 2026): 5 वेब एप्लिकेशन (HWS, QuickHub AI, VetWise, Hospital Management System, Woyce AI) पर काम किया।\n\nशिक्षा:\n• MCA — RK University, School of Engineering, Rajkot (2021–2022, CGPA: 8.0)\n• BCA — Atmiya University, Rajkot (2019–2021, CGPA: 7.0)`
    }
    return `Work Experience:\n• Software Engineer at Woyce Technologies and Services Pvt Ltd (July 2023 – July 2026)\n  Built and maintained 5 production apps: Health Wealth Safe (HWS), QuickHub AI, VetWise, Hospital Management System, and Woyce AI.\n\nEducation:\n• Master of Computer Applications (MCA) — RK University, School of Engineering, Rajkot (2021–2022, CGPA: 8.0)\n• Bachelor of Computer Applications (BCA) — Atmiya University, Rajkot (2019–2021, CGPA: 7.0)`
  }

  // 8. Who is Sachin / Profile
  if (/(who|sachin|about|profile|bio|role|developer|engineer|કોણ|સચિન|कौन|सचिन)/.test(q)) {
    if (lang === 'gu') {
      return `સચિન જયસુખભાઈ ચૌહાણ (Sachin Chauhan) ભારતના એક Full Stack Developer છે. તેમને 3 વર્ષનો અનુભવ છે અને 6 પ્રોજેક્ટ્સ પૂર્ણ કર્યા છે. તેઓ React.js, Next.js, Angular, NestJS, PostgreSQL અને આધુનિક AI ટેક્નોલોજીમાં નિષ્ણાત છે.`
    }
    if (lang === 'hi') {
      return `सचिन जयसुखभाई चौहान (Sachin Chauhan) भारत के एक Full Stack Developer हैं। उन्हें 3 साल का अनुभव है और उन्होंने 6 प्रोजेक्ट्स पूरे किए हैं। वे React.js, Next.js, Angular, NestJS, PostgreSQL और आधुनिक AI तकनीकों में काम करते हैं।`
    }
    return `Sachin Jaysukhbhai Chauhan is a Full Stack Developer based in India (${profileData.location.availability}) with 3 years of experience and 6 completed projects. He specializes in Frontend Architecture, React & Next.js, Angular, NestJS, PostgreSQL, and practical AI integrations.`
  }

  // 9. Greetings
  if (/^(hi|hello|hey|hii|helo|namaste|kem cho|good morning|good evening|good afternoon|નમસ્તે|કેમ છો|नमस्ते)[!.\s]*$/.test(q)) {
    if (lang === 'gu') {
      return `નમસ્તે! હું SC AI છું — સચિન ચૌહાણનો પર્સનલ AI આસિસ્ટન્ટ. તમે સચિનની સ્કિલ્સ, પ્રોજેક્ટ્સ, અનુભવ અથવા સંપર્ક વિશે પૂછી શકો છો.`
    }
    if (lang === 'hi') {
      return `नमस्ते! मैं SC AI हूँ — सचिन चौहान का पर्सनल AI असिस्टेंट। आप सचिन की स्किल्स, प्रोजेक्ट्स, अनुभव या संपर्क के बारे में पूछ सकते हैं।`
    }
    return `Hey! I'm SC AI, Sachin Chauhan's Personal AI Assistant. Ask me about his profile, tech stack, AI skills, cloud experience, projects, or how to contact him!`
  }

  // 10. Friendly unknown fallback
  if (lang === 'gu') {
    return `માફ કરશો, મારી પાસે સચિનના વેરિફાઇડ પોર્ટફોલિયો બહારની માહિતી નથી. તમે તેમની સ્કિલ્સ, પ્રોજેક્ટ્સ, અનુભવ, શિક્ષણ અથવા સંપર્ક (${profileData.email}) વિશે પૂછી શકો છો.`
  }
  if (lang === 'hi') {
    return `माफ़ कीजिए, मेरे पास सचिन के वेरिफ़ाइड पोर्टफोलियो के बाहर की जानकारी नहीं है। आप उनकी स्किल्स, प्रोजेक्ट्स, अनुभव, शिक्षा या संपर्क (${profileData.email}) के बारे में पूछ सकते हैं।`
  }
  return `I only answer from Sachin Chauhan's verified portfolio data, so I don't have details on that specific topic. You can ask me about his profile, tech stack, AI skills, cloud technologies, projects, work experience, education, or contact info (${profileData.email})!`
}
