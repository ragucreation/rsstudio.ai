import { useState, useRef, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { Mic, MicOff, Loader2, Volume2, Sparkles } from 'lucide-react';
import { GoogleGenAI, Modality, LiveServerMessage } from "@google/genai";

export default function AIVoicePanel() {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [modelResponse, setModelResponse] = useState('');
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const sessionRef = useRef<any>(null);
  const workletNodeRef = useRef<AudioWorkletNode | null>(null);

  const isConfigured = useMemo(() => {
    const key = process.env.GEMINI_API_KEY;
    return !!key && key !== 'PASTE_YOUR_GEMINI_API_KEY_HERE';
  }, []);

  const ai = useMemo(() => {
    if (!isConfigured) return null;
    try {
      return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } catch (err) {
      console.error("Failed to initialize Gemini SDK:", err);
      return null;
    }
  }, [isConfigured]);

  const startVoiceSession = async () => {
    if (!ai) return;
    try {
      setIsConnecting(true);
      
      // Initialize Audio Context
      audioContextRef.current = new AudioContext({ sampleRate: 16000 });
      
      // Load Audio Worklet for PCM processing
      const workletCode = `
        class AudioProcessor extends AudioWorkletProcessor {
          process(inputs, outputs, parameters) {
            const input = inputs[0][0];
            if (input) {
              // Convert Float32 to Int16
              const pcm = new Int16Array(input.length);
              for (let i = 0; i < input.length; i++) {
                pcm[i] = Math.max(-1, Math.min(1, input[i])) * 0x7FFF;
              }
              this.port.postMessage(pcm.buffer, [pcm.buffer]);
            }
            return true;
          }
        }
        registerProcessor('audio-processor', AudioProcessor);
      `;
      const blob = new Blob([workletCode], { type: 'application/javascript' });
      const url = URL.createObjectURL(blob);
      await audioContextRef.current.audioWorklet.addModule(url);
      
      // Get Microphone Stream
      streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      const source = audioContextRef.current.createMediaStreamSource(streamRef.current);
      workletNodeRef.current = new AudioWorkletNode(audioContextRef.current, 'audio-processor');
      
      // Connect to Gemini Live API
      const sessionPromise = ai.live.connect({
        model: "gemini-3.1-flash-live-preview",
        callbacks: {
          onopen: () => {
            setIsConnected(true);
            setIsConnecting(false);
            setIsListening(true);
            
            // Start sending audio
            if (workletNodeRef.current) {
              workletNodeRef.current.port.onmessage = (event) => {
                const buffer = event.data;
                const base64Data = btoa(String.fromCharCode(...new Uint8Array(buffer)));
                sessionPromise.then(session => {
                  session.sendRealtimeInput({
                    audio: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
                  });
                });
              };
            }
          },
          onmessage: async (message: LiveServerMessage) => {
            // Handle transcription
            if (message.serverContent?.modelTurn?.parts?.[0]?.text) {
              setModelResponse(prev => prev + message.serverContent?.modelTurn?.parts[0].text);
            }
            
            // Handle audio output
            const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (base64Audio && audioContextRef.current) {
              const binary = atob(base64Audio);
              const bytes = new Uint8Array(binary.length);
              for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
              const pcmData = new Int16Array(bytes.buffer);
              const floatData = new Float32Array(pcmData.length);
              for (let i = 0; i < pcmData.length; i++) floatData[i] = pcmData[i] / 0x7FFF;
              
              const audioBuffer = audioContextRef.current.createBuffer(1, floatData.length, 16000);
              audioBuffer.getChannelData(0).set(floatData);
              const source = audioContextRef.current.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(audioContextRef.current.destination);
              source.start();
            }
          },
          onclose: () => stopVoiceSession(),
          onerror: (err) => {
            console.error("Live API Error:", err);
            stopVoiceSession();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: "You are a helpful AI voice assistant for rsstudio.ai. Speak naturally and helpfully.",
        },
      });

      sessionRef.current = await sessionPromise;
      source.connect(workletNodeRef.current);
      workletNodeRef.current.connect(audioContextRef.current.destination);

    } catch (error) {
      console.error("Failed to start voice session:", error);
      setIsConnecting(false);
    }
  };

  const stopVoiceSession = () => {
    sessionRef.current?.close();
    streamRef.current?.getTracks().forEach(track => track.stop());
    audioContextRef.current?.close();
    setIsConnected(false);
    setIsListening(false);
    setIsConnecting(false);
    setModelResponse('');
  };

  useEffect(() => {
    return () => stopVoiceSession();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center">
      <div className="mb-12 relative">
        <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 ${
          isListening ? 'bg-foreground scale-110 shadow-[0_0_50px_rgba(var(--color-foreground),0.3)]' : 'bg-foreground/5'
        }`}>
          {isConnecting ? (
            <Loader2 className="w-12 h-12 animate-spin text-foreground/50" />
          ) : isListening ? (
            <Volume2 className="w-12 h-12 text-background animate-pulse" />
          ) : (
            <Mic className="w-12 h-12 text-foreground/20" />
          )}
        </div>
        
        {isListening && (
          <div className="absolute -inset-4 border border-foreground/20 rounded-full animate-ping" />
        )}
      </div>

      <h3 className="text-2xl font-bold mb-4 text-foreground">
        {isListening ? "I'm Listening..." : isConnecting ? "Connecting..." : "Voice Conversation"}
      </h3>
      
      <p className="text-foreground/40 mb-12 max-w-xs">
        {isListening 
          ? "Speak naturally. I can hear you and respond in real-time." 
          : "Experience the power of Gemini Live API with real-time voice interaction."}
      </p>

      {modelResponse && (
        <div className="mb-8 p-4 glass rounded-2xl text-sm text-foreground/70 max-w-md animate-in fade-in slide-in-from-bottom-4">
          {modelResponse}
        </div>
      )}

      {!isConfigured && (
        <div className="mt-8 p-4 bg-orange-500/10 border border-orange-500/20 rounded-2xl text-center max-w-xs">
          <p className="text-xs text-orange-500 font-medium mb-1">Missing Gemini API Key</p>
          <p className="text-[10px] text-orange-500/60 leading-tight">
            Please add your key to <code>.env.local</code> to enable real-time voice features.
          </p>
        </div>
      )}

      <button
        onClick={isListening ? stopVoiceSession : startVoiceSession}
        disabled={isConnecting || !isConfigured}
        className={`px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all ${
          isListening 
            ? 'bg-red-500/20 text-red-500 border border-red-500/50 hover:bg-red-500/30' 
            : isConfigured 
              ? 'bg-foreground text-background hover:scale-105'
              : 'bg-foreground/5 text-foreground/20 cursor-not-allowed'
        }`}
      >
        {isListening ? (
          <><MicOff className="w-5 h-5" /> End Session</>
        ) : (
          <><Mic className="w-5 h-5" /> Start Conversation</>
        )}
      </button>
    </div>
  );
}
