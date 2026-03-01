import { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { MapPin, Send, Loader2, Navigation, Map as MapIcon } from 'lucide-react';
import Markdown from 'react-markdown';

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Message {
  role: 'user' | 'agent';
  text: string;
  links?: { uri: string; title: string }[];
}

export function MapsAgent() {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [location, setLocation] = useState<{latitude: number, longitude: number} | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Try to get user's location
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          console.error("Error getting location:", error);
          // Fallback to San Francisco
          setLocation({ latitude: 37.7749, longitude: -122.4194 });
        }
      );
    } else {
      setLocation({ latitude: 37.7749, longitude: -122.4194 });
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    const userQuery = query;
    setQuery('');
    setMessages(prev => [...prev, { role: 'user', text: userQuery }]);
    setIsLoading(true);

    try {
      const config: any = {
        tools: [{ googleMaps: {} }],
      };

      if (location) {
        config.toolConfig = {
          retrievalConfig: {
            latLng: {
              latitude: location.latitude,
              longitude: location.longitude
            }
          }
        };
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: userQuery,
        config
      });

      const text = response.text || "I couldn't find any information.";
      
      // Extract grounding chunks
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const links: { uri: string; title: string }[] = [];
      
      chunks.forEach((chunk: any) => {
        if (chunk.maps?.uri) {
          links.push({
            uri: chunk.maps.uri,
            title: chunk.maps.title || 'View on Google Maps'
          });
        }
      });

      setMessages(prev => [...prev, { role: 'agent', text, links }]);
    } catch (error) {
      console.error("Error calling Gemini:", error);
      setMessages(prev => [...prev, { role: 'agent', text: "Sorry, I encountered an error while searching for locations. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 pb-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        {messages.length === 0 ? (
          <div className="text-center text-white/50 text-sm mt-8 space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto border border-emerald-500/20">
              <MapIcon className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <p className="font-medium text-white/70">Location Agent</p>
              <p className="text-xs mt-1">Ask me about places, routes, or directions.</p>
            </div>
            <div className="flex flex-col gap-2 mt-4 text-xs">
              <button onClick={() => setQuery("What are some good coffee shops nearby?")} className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-md py-2 px-3 text-left transition-colors">
                "What are some good coffee shops nearby?"
              </button>
              <button onClick={() => setQuery("How do I get to the nearest park?")} className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-md py-2 px-3 text-left transition-colors">
                "How do I get to the nearest park?"
              </button>
            </div>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[95%] rounded-lg p-3 text-sm ${
                msg.role === 'user' 
                  ? 'bg-emerald-600/80 text-white' 
                  : 'bg-white/10 text-white/90'
              }`}>
                {msg.role === 'agent' ? (
                  <div className="prose prose-invert prose-sm max-w-none prose-p:leading-relaxed prose-pre:bg-black/50 prose-a:text-emerald-400 hover:prose-a:text-emerald-300">
                    <Markdown>{msg.text}</Markdown>
                  </div>
                ) : (
                  msg.text
                )}
              </div>
              
              {msg.links && msg.links.length > 0 && (
                <div className="mt-2 space-y-1.5 w-full pl-1">
                  <p className="text-[10px] text-white/40 font-medium uppercase tracking-wider">Locations Found</p>
                  <div className="flex flex-wrap gap-2">
                    {msg.links.map((link, lIdx) => (
                      <a 
                        key={lIdx} 
                        href={link.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 bg-emerald-900/20 hover:bg-emerald-900/40 border border-emerald-500/20 rounded-md px-2.5 py-1.5 transition-colors max-w-full"
                      >
                        <Navigation className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">{link.title}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex items-start">
            <div className="bg-white/10 rounded-lg p-3 text-sm flex items-center gap-2 text-white/70">
              <Loader2 className="w-4 h-4 animate-spin" />
              Searching maps...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="mt-auto pt-4 border-t border-white/10">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about places..."
            className="w-full bg-black/50 border border-white/10 rounded-lg py-2.5 pl-3 pr-10 text-sm text-white placeholder:text-white/30 outline-none focus:border-emerald-500/50 transition-colors"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!query.trim() || isLoading}
            className="absolute right-1.5 top-1.5 bottom-1.5 w-8 flex items-center justify-center rounded-md bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:hover:bg-emerald-600 transition-colors"
          >
            <Send className="w-3.5 h-3.5 text-white" />
          </button>
        </div>
        {location && (
          <div className="mt-2 flex items-center gap-1.5 text-[10px] text-white/40">
            <MapPin className="w-3 h-3" />
            Using location: {location.latitude.toFixed(2)}, {location.longitude.toFixed(2)}
          </div>
        )}
      </form>
    </div>
  );
}
