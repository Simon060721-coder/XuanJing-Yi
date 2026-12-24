import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export type Language = 'zh-CN' | 'zh-TW'

const STORAGE_KEY = 'xuanjing-lang'

interface LanguageContextValue {
  lang: Language
  setLang: (lang: Language) => void
  /** 按当前语言转换简体文案：繁体时输出繁体，简体时原样返回 */
  t: (text: string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  // opencc 词典体积大，改为切到繁体时才动态加载，避免拖慢简体首屏
  const [toTraditional, setToTraditional] = useState<((text: string) => string) | null>(null)
  const [lang, setLangState] = useState<Language>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === 'zh-TW' ? 'zh-TW' : 'zh-CN'
    } catch {
      return 'zh-CN'
    }
  })

  useEffect(() => {
    if (lang === 'zh-TW' && !toTraditional) {
      import('./zhConverter').then((m) => setToTraditional(() => m.toTraditional))
    }
  }, [lang, toTraditional])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // 忽略存储失败（如隐私模式）
    }
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang: setLangState,
      t: (text: string) => (lang === 'zh-TW' && toTraditional ? toTraditional(text) : text),
    }),
    [lang, toTraditional],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage 必须在 LanguageProvider 内使用')
  return ctx
}
