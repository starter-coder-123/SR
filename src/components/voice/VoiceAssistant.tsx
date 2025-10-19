'use client';

import { useState, useEffect, useRef } from 'react';
import { useSettings } from '@/hooks/use-settings';
import { useSpeechRecognition } from '@/hooks/use-speech-recognition';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mic, MicOff, Bot, User, Loader2 } from 'lucide-react';

export default function VoiceAssistant() {
  const { settings, isLoaded: settingsLoaded } = useSettings();
  const [conversation, setConversation] = useState<{ type: 'user' | 'ai'; text: string }[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleTranscript = async (text: string) => {
    if (!text) return;
    setConversation((prev) => [...prev, { type: 'user', text }]);
    setIsProcessing(true);
    
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderRequest: text }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data = await response.json();
      setConversation((prev) => [...prev, { type: 'ai', text: data.orderConfirmation }]);
    } catch (error) {
      console.error("Error communicating with AI:", error);
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      setConversation((prev) => [...prev, { type: 'ai', text: `Sorry, I encountered an error: ${errorMessage}` }]);
    } finally {
      setIsProcessing(false);
    }
  };

  const { isListening, startListening, stopListening, hasRecognitionSupport } = useSpeechRecognition({
    onTranscript: handleTranscript,
    language: settings.language,
  });

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [conversation]);


  if (!settingsLoaded) {
    return (
        <div className="flex items-center justify-center h-96">
            <Loader2 className="w-8 h-8 animate-spin" />
        </div>
    );
  }

  return (
    <div className="flex flex-col max-w-2xl mx-auto h-[70vh]">
        <div className="space-y-2 mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight">Voice Assistant</h1>
            <p className="text-muted-foreground">
                Press the microphone and speak your order.
            </p>
        </div>
      
      <Card className="flex-1 flex flex-col">
        <CardContent className="flex-1 p-4 space-y-4 overflow-y-auto" ref={scrollRef}>
          {conversation.length === 0 && (
             <div className="flex flex-col items-center justify-center h-full text-center">
                <Bot className="w-12 h-12 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">I'm listening. What would you like to order?</p>
             </div>
          )}
          {conversation.map((entry, index) => (
            <div key={index} className={`flex items-start gap-4 ${entry.type === 'user' ? 'justify-end' : ''}`}>
              {entry.type === 'ai' && <Bot className="w-6 h-6 flex-shrink-0" />}
              <div className={`rounded-lg p-3 max-w-[80%] ${entry.type === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                <p className="text-sm">{entry.text}</p>
              </div>
              {entry.type === 'user' && <User className="w-6 h-6 flex-shrink-0" />}
            </div>
          ))}
           {isProcessing && (
              <div className="flex items-start gap-4">
                  <Bot className="w-6 h-6 flex-shrink-0" />
                  <div className="rounded-lg p-3 bg-muted">
                      <Loader2 className="w-5 h-5 animate-spin" />
                  </div>
              </div>
            )}
        </CardContent>
      </Card>

      <div className="flex justify-center p-4">
        {!hasRecognitionSupport ? (
            <p className='text-destructive'>Your browser does not support speech recognition.</p>
        ) : (
            <Button
                size="lg"
                className={`rounded-full w-20 h-20 transition-all duration-300 ${isListening ? 'bg-red-500 hover:bg-red-600' : 'bg-primary hover:bg-primary/90'}`}
                onClick={isListening ? stopListening : startListening}
            >
                {isListening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
            </Button>
        )}
      </div>
    </div>
  );
}
