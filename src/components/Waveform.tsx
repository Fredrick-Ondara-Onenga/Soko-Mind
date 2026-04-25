import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface WaveformProps {
  isSpeaking: boolean;
  isListening: boolean;
  className?: string;
}

export default function Waveform({ isSpeaking, isListening, className }: WaveformProps) {
  const bars = Array.from({ length: 12 });

  if (!isSpeaking && !isListening) return null;

  return (
    <div className={cn("flex items-center justify-center gap-1 h-12", className)}>
      {bars.map((_, i) => (
        <motion.div
          key={i}
          className="w-1.5 bg-brand-accent rounded-full"
          animate={{
            height: isListening ? [10, 40, 10] : [10, 30, 20, 40, 10],
          }}
          transition={{
            duration: 0.5 + Math.random() * 0.5,
            repeat: Infinity,
            delay: i * 0.05,
          }}
        />
      ))}
    </div>
  );
}
