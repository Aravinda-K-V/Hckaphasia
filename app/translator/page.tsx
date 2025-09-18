"use client"

import { useState, useRef, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { useLanguage } from "@/hooks/use-language"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Languages,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Copy,
  RotateCcw,
  Zap,
  Globe,
  MessageSquare,
  Video,
} from "lucide-react"

const supportedLanguages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "it", name: "Italiano", flag: "🇮🇹" },
  { code: "pt", name: "Português", flag: "🇵🇹" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
  { code: "ja", name: "日本語", flag: "🇯🇵" },
  { code: "ko", name: "한국어", flag: "🇰🇷" },
  { code: "ar", name: "العربية", flag: "🇸🇦" },
]

interface TranslationHistory {
  id: string
  sourceText: string
  translatedText: string
  sourceLang: string
  targetLang: string
  timestamp: Date
  confidence: number
}

export default function TranslatorPage() {
  const { t } = useLanguage()
  const [sourceText, setSourceText] = useState("")
  const [translatedText, setTranslatedText] = useState("")
  const [sourceLang, setSourceLang] = useState("en")
  const [targetLang, setTargetLang] = useState("es")
  const [isTranslating, setIsTranslating] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [translationHistory, setTranslationHistory] = useState<TranslationHistory[]>([])
  const [confidence, setConfidence] = useState(0)
  const recognitionRef = useRef<any>(null)
  const synthRef = useRef<any>(null)

  // Initialize speech recognition and synthesis
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Speech Recognition
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = true
        recognitionRef.current.interimResults = true
        recognitionRef.current.lang = sourceLang

        recognitionRef.current.onresult = (event: any) => {
          let finalTranscript = ""
          for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript
            }
          }
          if (finalTranscript) {
            setSourceText(finalTranscript)
            handleTranslate(finalTranscript)
          }
        }

        recognitionRef.current.onerror = () => {
          setIsListening(false)
        }
      }

      // Speech Synthesis
      synthRef.current = window.speechSynthesis
    }
  }, [sourceLang])

  const handleTranslate = async (textToTranslate: string = sourceText) => {
    if (!textToTranslate.trim()) return

    setIsTranslating(true)

    // Simulate AI translation with realistic delay
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000))

    // Mock translation logic - in real app, this would call a translation API
    const mockTranslations: Record<string, Record<string, string>> = {
      en: {
        es: "Hola, ¿cómo está usted hoy? Me siento un poco mareado.",
        fr: "Bonjour, comment allez-vous aujourd'hui ? Je me sens un peu étourdi.",
        de: "Hallo, wie geht es Ihnen heute? Mir ist etwas schwindelig.",
      },
      es: {
        en: "Hello, how are you today? I feel a little dizzy.",
        fr: "Bonjour, comment allez-vous aujourd'hui ? Je me sens un peu étourdi.",
        de: "Hallo, wie geht es Ihnen heute? Mir ist etwas schwindelig.",
      },
      fr: {
        en: "Hello, how are you today? I feel a little dizzy.",
        es: "Hola, ¿cómo está usted hoy? Me siento un poco mareado.",
        de: "Hallo, wie geht es Ihnen heute? Mir ist etwas schwindelig.",
      },
    }

    const translated =
      mockTranslations[sourceLang]?.[targetLang] || `[AI Translation] ${textToTranslate} → ${targetLang.toUpperCase()}`

    const confidenceScore = 85 + Math.random() * 15

    setTranslatedText(translated)
    setConfidence(Math.round(confidenceScore))

    // Add to history
    const newTranslation: TranslationHistory = {
      id: Date.now().toString(),
      sourceText: textToTranslate,
      translatedText: translated,
      sourceLang,
      targetLang,
      timestamp: new Date(),
      confidence: Math.round(confidenceScore),
    }

    setTranslationHistory((prev) => [newTranslation, ...prev.slice(0, 9)])
    setIsTranslating(false)
  }

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
    } else {
      recognitionRef.current?.start()
      setIsListening(true)
    }
  }

  const speakTranslation = () => {
    if (synthRef.current && translatedText) {
      if (isSpeaking) {
        synthRef.current.cancel()
        setIsSpeaking(false)
      } else {
        const utterance = new SpeechSynthesisUtterance(translatedText)
        utterance.lang = targetLang
        utterance.onstart = () => setIsSpeaking(true)
        utterance.onend = () => setIsSpeaking(false)
        synthRef.current.speak(utterance)
      }
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const swapLanguages = () => {
    setSourceLang(targetLang)
    setTargetLang(sourceLang)
    setSourceText(translatedText)
    setTranslatedText(sourceText)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8 slide-in-up">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center glow-effect">
              <Languages className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-4xl font-bold gradient-text">AI Medical Translator</h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real-time translation for medical consultations and patient communication. Break language barriers in
            healthcare with AI-powered precision.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Translation Interface */}
          <div className="lg:col-span-2 space-y-6">
            {/* Language Selection */}
            <Card className="bg-card/50 backdrop-blur-sm border-border slide-in-left">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Globe className="w-5 h-5 text-primary" />
                  <span>Language Selection</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">From</label>
                    <Select value={sourceLang} onValueChange={setSourceLang}>
                      <SelectTrigger className="bg-input border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {supportedLanguages.map((lang) => (
                          <SelectItem key={lang.code} value={lang.code}>
                            <div className="flex items-center space-x-2">
                              <span>{lang.flag}</span>
                              <span>{lang.name}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={swapLanguages}
                    className="mt-6 hover-scale bg-transparent"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </Button>

                  <div className="flex-1">
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">To</label>
                    <Select value={targetLang} onValueChange={setTargetLang}>
                      <SelectTrigger className="bg-input border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {supportedLanguages.map((lang) => (
                          <SelectItem key={lang.code} value={lang.code}>
                            <div className="flex items-center space-x-2">
                              <span>{lang.flag}</span>
                              <span>{lang.name}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Translation Interface */}
            <Card className="bg-card/50 backdrop-blur-sm border-border slide-in-up">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    <span>Real-time Translation</span>
                  </div>
                  {confidence > 0 && (
                    <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/30">
                      {confidence}% Confidence
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Source Text */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-muted-foreground">
                      Source ({supportedLanguages.find((l) => l.code === sourceLang)?.name})
                    </label>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={toggleListening}
                        className={`${isListening ? "bg-red-500/20 text-red-400 border-red-500/30" : "bg-transparent"} hover-scale`}
                      >
                        {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                        {isListening ? "Stop" : "Listen"}
                      </Button>
                    </div>
                  </div>
                  <Textarea
                    placeholder="Type or speak your message..."
                    value={sourceText}
                    onChange={(e) => setSourceText(e.target.value)}
                    className="min-h-[120px] bg-input border-border resize-none"
                  />
                </div>

                <div className="flex justify-center">
                  <Button
                    onClick={() => handleTranslate()}
                    disabled={!sourceText.trim() || isTranslating}
                    className="glow-effect btn-futuristic"
                  >
                    {isTranslating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                        Translating...
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 mr-2" />
                        Translate
                      </>
                    )}
                  </Button>
                </div>

                {/* Translated Text */}
                {translatedText && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-muted-foreground">
                        Translation ({supportedLanguages.find((l) => l.code === targetLang)?.name})
                      </label>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyToClipboard(translatedText)}
                          className="bg-transparent hover-scale"
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={speakTranslation}
                          className={`${isSpeaking ? "bg-blue-500/20 text-blue-400 border-blue-500/30" : "bg-transparent"} hover-scale`}
                        >
                          {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>
                    <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                      <p className="text-foreground">{translatedText}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="bg-card/50 backdrop-blur-sm border-border slide-in-right">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent hover-glow">
                  <Video className="w-4 h-4 mr-2" />
                  Start Video Call
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent hover-glow">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Chat Translation
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent hover-glow">
                  <Languages className="w-4 h-4 mr-2" />
                  Medical Phrases
                </Button>
              </CardContent>
            </Card>

            {/* Translation History */}
            <Card className="bg-card/50 backdrop-blur-sm border-border slide-in-right stagger-2">
              <CardHeader>
                <CardTitle className="text-lg">Recent Translations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 max-h-96 overflow-y-auto">
                {translationHistory.length === 0 ? (
                  <p className="text-muted-foreground text-sm text-center py-4">
                    No translations yet. Start translating to see your history.
                  </p>
                ) : (
                  translationHistory.map((item) => (
                    <div key={item.id} className="p-3 bg-accent/20 rounded-lg border border-border/50">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-muted-foreground">
                            {supportedLanguages.find((l) => l.code === item.sourceLang)?.flag} →{" "}
                            {supportedLanguages.find((l) => l.code === item.targetLang)?.flag}
                          </span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {item.confidence}%
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1 truncate">{item.sourceText}</p>
                      <p className="text-sm text-foreground truncate">{item.translatedText}</p>
                      <p className="text-xs text-muted-foreground mt-2">{item.timestamp.toLocaleTimeString()}</p>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
