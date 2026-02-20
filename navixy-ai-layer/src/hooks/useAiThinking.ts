import { useState, useCallback } from 'react';
import type { ChatMessage } from '../types';

interface UseAiThinkingReturn {
  messages: ChatMessage[];
  thinkingSteps: string[];
  visibleSteps: number;
  phase: 'idle' | 'thinking' | 'done';
  run: (userText: string, steps: string[], answer: string) => Promise<void>;
  addFollowUp: (text: string) => void;
  reset: () => void;
}

export function useAiThinking(): UseAiThinkingReturn {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [thinkingSteps, setThinkingSteps] = useState<string[]>([]);
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'thinking' | 'done'>('idle');

  const run = useCallback(async (userText: string, steps: string[], answer: string) => {
    setMessages([{ role: 'user', text: userText }]);
    setThinkingSteps(steps);
    setVisibleSteps(0);
    setPhase('thinking');

    for (let i = 0; i < steps.length; i++) {
      await new Promise((r) => setTimeout(r, 550 + Math.random() * 200));
      setVisibleSteps(i + 1);
    }
    await new Promise((r) => setTimeout(r, 400));
    setPhase('done');
    setMessages((prev) => [...prev, { role: 'ai', text: answer }]);
  }, []);

  const addFollowUp = useCallback((text: string) => {
    setMessages((prev) => [...prev, { role: 'user', text }]);
  }, []);

  const reset = useCallback(() => {
    setMessages([]);
    setThinkingSteps([]);
    setVisibleSteps(0);
    setPhase('idle');
  }, []);

  return { messages, thinkingSteps, visibleSteps, phase, run, addFollowUp, reset };
}
