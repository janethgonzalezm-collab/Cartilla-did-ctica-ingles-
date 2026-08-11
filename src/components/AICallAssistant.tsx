import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  Send,
  X,
  Bot,
  User,
  MessageSquare,
  HelpCircle,
  Clock,
  Award,
  BookOpen
} from 'lucide-react';
import { AICallMessage } from '../types';

interface AICallAssistantProps {
  studentName: string;
  groupName: string;
  onAddXP?: (amount: number) => void;
  currentWordContext?: string;
  forceOpen?: boolean;
  onCloseCall?: () => void;
}

export const AICallAssistant: React.FC<AICallAssistantProps> = ({
  studentName,
  groupName,
  onAddXP,
  currentWordContext,
  forceOpen,
  onCloseCall
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (forceOpen) {
      handleStartCall();
    }
  }, [forceOpen]);
  const [isCalling, setIsCalling] = useState(false);
  const [callStatus, setCallStatus] = useState<'idle' | 'dialing' | 'connected' | 'ended'>('idle');
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [messages, setMessages] = useState<AICallMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [recognitionSupported, setRecognitionSupported] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Check Web Speech API support
  useEffect(() => {
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      setRecognitionSupported(true);
    }
  }, []);

  // Timer for active call
  useEffect(() => {
    if (callStatus === 'connected') {
      timerRef.current = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setCallDuration(0);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [callStatus]);

  // Auto scroll messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  // Play Dialing Sound Effect using Web Audio API
  const playDialTone = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.frequency.value = 440; // A4
      osc2.frequency.value = 480;
      gain.gain.value = 0.05;

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start();
      osc2.start();

      setTimeout(() => {
        osc1.stop();
        osc2.stop();
        ctx.close();
      }, 1200);
    } catch {
      // Audio fallback
    }
  };

  // Start Call Handler
  const handleStartCall = async () => {
    setIsOpen(true);
    setIsCalling(true);
    setCallStatus('dialing');
    playDialTone();

    // Ringing delay simulation
    setTimeout(async () => {
      setCallStatus('connected');
      setIsCalling(false);

      // Initial AI greeting message
      const welcomeText = `¡Hola ${studentName || 'estudiante'} de ${groupName}! Soy la voz con Inteligencia Artificial del Profe Jose Jorge. ¡Qué alegría saludarte! Estoy listo para ayudarte a practicar deletreo en inglés, responder dudas de pronunciación y darte pistas. ¿Qué palabra te gustaría deletrear o revisar hoy?`;

      const welcomeMsg: AICallMessage = {
        id: Date.now().toString(),
        sender: 'ai',
        text: welcomeText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages([welcomeMsg]);
      speakResponse(welcomeText);
    }, 2000);
  };

  // End Call Handler
  const handleEndCall = () => {
    setCallStatus('ended');
    setIsListening(false);
    setIsAiSpeaking(false);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    if (callDuration > 10 && onAddXP) {
      onAddXP(25);
    }

    setTimeout(() => {
      setCallStatus('idle');
      setIsOpen(false);
      onCloseCall?.();
    }, 1500);
  };

  // Speak response using SpeechSynthesis or Gemini TTS
  const speakResponse = (text: string) => {
    if (!isSpeakerOn) return;

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-CO';
      utterance.rate = 0.95;

      utterance.onstart = () => setIsAiSpeaking(true);
      utterance.onend = () => setIsAiSpeaking(false);
      utterance.onerror = () => setIsAiSpeaking(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  // Send message to AI endpoint
  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || isThinking) return;

    const userMsg: AICallMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsThinking(true);

    try {
      const response = await fetch('/api/ai-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage: query,
          conversationHistory: messages.map((m) => ({
            role: m.sender,
            text: m.text
          })),
          studentName: studentName || 'Estudiante MOVA',
          topic: 'Práctica de Deletreo y Vocabulario en Inglés',
          wordContext: currentWordContext || ''
        })
      });

      const data = await response.json();
      const aiText = data.response || '¡Excelente esfuerzo! Sigue intentando tu deletreo en inglés.';

      const aiMsg: AICallMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        audioBase64: data.audioBase64 || null
      };

      setMessages((prev) => [...prev, aiMsg]);
      speakResponse(aiText);
    } catch (err) {
      console.error('Call API error:', err);
      const fallbackText = `¡Excelente intento! Recuerda que en inglés cada letra cuenta. ¿Quieres probar deletreando la palabra letra por letra?`;
      const fallbackMsg: AICallMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: fallbackText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
      speakResponse(fallbackText);
    } finally {
      setIsThinking(false);
    }
  };

  // Handle Speech Recognition Mic toggle
  const toggleSpeechRecognition = () => {
    if (isMuted) return;

    if (!recognitionSupported) {
      alert('Tu navegador no soporta entrada directa por voz. Puedes escribir tus respuestas en el chat de la llamada.');
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'es-CO';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      if (!isListening) {
        setIsListening(true);
        recognition.start();

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setIsListening(false);
          if (transcript) {
            handleSendMessage(transcript);
          }
        };

        recognition.onerror = () => {
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };
      } else {
        setIsListening(false);
        recognition.stop();
      }
    } catch {
      setIsListening(false);
    }
  };

  // Format Call Timer
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      {/* FLOATING ACTION TRIGGER WIDGET */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        {/* Helper pulse badge when call is closed */}
        {!isOpen && (
          <div className="hidden md:flex items-center gap-2 bg-slate-900/90 text-white px-3.5 py-2 rounded-2xl border border-indigo-500/40 shadow-xl text-xs backdrop-blur-md animate-fade-in">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-extrabold text-indigo-200">Profe Jose Jorge IA</span>
            <span className="text-slate-400">| ¡Llamar en Vivo!</span>
          </div>
        )}

        <button
          onClick={handleStartCall}
          className="relative group bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 active:scale-95 flex items-center justify-center border-2 border-indigo-300"
          title="Llamada de Voz con IA - Profe Jose Jorge"
        >
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-slate-900 rounded-full animate-pulse" />
          <Phone className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
        </button>
      </div>

      {/* SMARTPHONE CALL MODAL / DRAWER INTERFACE */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-lg bg-slate-900 border-2 border-indigo-500/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[85vh] max-h-[700px] relative">
            
            {/* Call Top Header */}
            <div className="bg-indigo-600 text-white p-4 sm:p-5 flex items-center justify-between border-b border-indigo-500/30">
              <div className="flex items-center gap-3">
                {/* Profe Avatar */}
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-indigo-800 border-2 border-white flex items-center justify-center text-xl font-black text-amber-300 shadow-md overflow-hidden">
                    <Bot className="w-7 h-7 text-amber-300" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-indigo-900 rounded-full" />
                </div>

                <div>
                  <h3 className="text-base font-black text-white flex items-center gap-2">
                    Profe Jose Jorge IA
                    <span className="px-2 py-0.5 rounded-full bg-white/20 text-indigo-100 text-[10px] font-extrabold">
                      IE MOVA
                    </span>
                  </h3>
                  <p className="text-xs text-indigo-100 font-medium flex items-center gap-1.5">
                    {callStatus === 'dialing' && (
                      <span className="text-amber-300 animate-pulse">Llamando...</span>
                    )}
                    {callStatus === 'connected' && (
                      <>
                        <Clock className="w-3 h-3 text-emerald-300" />
                        <span className="font-mono font-bold text-emerald-300">
                          {formatTime(callDuration)}
                        </span>
                        <span>• En vivo</span>
                      </>
                    )}
                    {callStatus === 'ended' && (
                      <span className="text-rose-300 font-bold">Llamada Finalizada</span>
                    )}
                  </p>
                </div>
              </div>

              {/* Header Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsSpeakerOn(!isSpeakerOn)}
                  className={`p-2 rounded-xl transition-colors ${
                    isSpeakerOn ? 'bg-white/20 text-white' : 'bg-rose-500/80 text-white'
                  }`}
                  title={isSpeakerOn ? 'Sonido Activado' : 'Sonido Silenciado'}
                >
                  {isSpeakerOn ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                </button>

                <button
                  onClick={() => {
                    setIsOpen(false);
                    onCloseCall?.();
                  }}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Dialing Screen Animation */}
            {callStatus === 'dialing' && (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-6 bg-slate-900">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-indigo-600/30 border-4 border-indigo-500 flex items-center justify-center animate-ping absolute inset-0 opacity-75" />
                  <div className="w-24 h-24 rounded-full bg-indigo-600 border-4 border-white flex items-center justify-center relative shadow-2xl">
                    <Bot className="w-12 h-12 text-amber-300" />
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="text-xl font-black text-white">Conectando con el Profe IA...</h4>
                  <p className="text-xs text-slate-400">
                    Estableciendo voz interactiva pedagógica para {studentName || 'Estudiante MOVA'} ({groupName})
                  </p>
                </div>

                <button
                  onClick={handleEndCall}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-black px-6 py-3 rounded-2xl flex items-center gap-2 shadow-lg"
                >
                  <PhoneOff className="w-5 h-5" /> Cancelar
                </button>
              </div>
            )}

            {/* Active Call Conversation Area */}
            {callStatus === 'connected' && (
              <>
                {/* Audio Waveform Bar */}
                <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-indigo-300 font-bold">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>{isAiSpeaking ? 'El Profe está hablando...' : isListening ? 'Escuchando tu voz...' : 'Voz lista'}</span>
                  </div>

                  {/* Equalizer Visualizer Bars */}
                  <div className="flex items-end gap-1 h-5">
                    {[1, 2, 3, 4, 5].map((bar) => (
                      <div
                        key={bar}
                        className={`w-1 rounded-full bg-emerald-400 transition-all duration-300 ${
                          isAiSpeaking || isListening
                            ? 'animate-bounce'
                            : 'h-2 opacity-40'
                        }`}
                        style={{
                          height: isAiSpeaking || isListening ? `${Math.floor(Math.random() * 16) + 8}px` : '6px',
                          animationDelay: `${bar * 100}ms`
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Conversation Log Feed */}
                <div className="flex-1 p-4 overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-slate-800">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex gap-2.5 max-w-[85%] ${
                        msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-xs ${
                          msg.sender === 'user'
                            ? 'bg-indigo-600 text-white'
                            : 'bg-amber-400 text-slate-950'
                        }`}
                      >
                        {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                      </div>

                      <div
                        className={`p-3.5 rounded-2xl text-xs space-y-1 shadow-md ${
                          msg.sender === 'user'
                            ? 'bg-indigo-600 text-white rounded-tr-none font-medium'
                            : 'bg-slate-800 text-slate-100 border border-slate-700 rounded-tl-none'
                        }`}
                      >
                        <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>
                        <p className={`text-[10px] text-right ${
                          msg.sender === 'user' ? 'text-indigo-200' : 'text-slate-400'
                        }`}>
                          {msg.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}

                  {isThinking && (
                    <div className="flex items-center gap-2 text-slate-400 text-xs italic bg-slate-950/60 p-3 rounded-2xl border border-slate-800 max-w-xs">
                      <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                      Profe Jose Jorge IA está respondiendo...
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Topics Chips */}
                <div className="px-4 py-2 bg-slate-950 border-t border-slate-800 flex items-center gap-2 overflow-x-auto scrollbar-none text-[11px]">
                  <span className="text-slate-500 shrink-0 font-bold">Sugerencias:</span>
                  <button
                    onClick={() => handleSendMessage("¿Cómo pronuncio y deletreo 'butterfly'?")}
                    className="px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white transition-colors border border-slate-700 shrink-0"
                  >
                    🗣️ Pronunciación 'butterfly'
                  </button>
                  <button
                    onClick={() => handleSendMessage("Dame una palabra reto en inglés para deletrear.")}
                    className="px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white transition-colors border border-slate-700 shrink-0"
                  >
                    🎯 Dame una palabra reto
                  </button>
                  <button
                    onClick={() => handleSendMessage("Dame un consejo pedagógico para memorizar el vocabulario.")}
                    className="px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white transition-colors border border-slate-700 shrink-0"
                  >
                    💡 Consejo de estudio
                  </button>
                </div>

                {/* Call Controls & Input Footer */}
                <div className="bg-slate-950 p-4 border-t border-slate-800 space-y-3">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendMessage();
                    }}
                    className="flex items-center gap-2"
                  >
                    <input
                      type="text"
                      placeholder={isListening ? 'Escuchando tu voz...' : 'Escribe o habla en la llamada...'}
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 font-medium"
                    />

                    {/* Microphone Voice Button */}
                    <button
                      type="button"
                      onClick={toggleSpeechRecognition}
                      className={`p-2.5 rounded-xl border transition-all ${
                        isListening
                          ? 'bg-rose-600 text-white border-rose-400 animate-pulse'
                          : isMuted
                          ? 'bg-slate-800 text-slate-500 border-slate-700'
                          : 'bg-slate-800 hover:bg-indigo-600 text-indigo-300 hover:text-white border-slate-700'
                      }`}
                      title={isListening ? 'Detener micrófono' : 'Hablar por micrófono'}
                    >
                      {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    </button>

                    {/* Send Button */}
                    <button
                      type="submit"
                      disabled={!inputMessage.trim() || isThinking}
                      className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white p-2.5 rounded-xl transition-colors"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>

                  {/* Red Hangup Call Bar */}
                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => setIsMuted(!isMuted)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition-colors ${
                        isMuted ? 'bg-rose-950/60 text-rose-300 border-rose-800' : 'bg-slate-800 text-slate-300 border-slate-700'
                      }`}
                    >
                      {isMuted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5 text-emerald-400" />}
                      <span>{isMuted ? 'Mic Silenciado' : 'Mic Activo'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleEndCall}
                      className="bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs px-5 py-2 rounded-xl shadow-lg flex items-center gap-2 transition-all transform active:scale-95"
                    >
                      <PhoneOff className="w-4 h-4" />
                      <span>Finalizar Llamada</span>
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Call Ended Summary Screen */}
            {callStatus === 'ended' && (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4 bg-slate-900">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
                  <Award className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-black text-white">¡Llamada completada!</h4>
                <p className="text-xs text-slate-300 max-w-xs">
                  Has acumulado <span className="text-amber-300 font-bold">+25 XP</span> por interactuar con tu tutor de Inteligencia Artificial del Profe Jose Jorge.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
