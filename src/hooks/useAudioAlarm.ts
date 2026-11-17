import { useRef, useCallback } from 'react';
import type { FocusSettings } from '../types/focus';

export const useAudioAlarm = () => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isPlayingRef = useRef(false);
  const stopFnRef = useRef<(() => void) | null>(null);

  const getCtx = useCallback(() => {
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    return audioCtxRef.current;
  }, []);

  const unlockAudio = useCallback(() => {
    // Call on user gesture to unlock autoplay
    const ctx = getCtx();
    if (ctx.state === 'suspended') ctx.resume();
  }, [getCtx]);

  const stopAlarm = useCallback(() => {
    isPlayingRef.current = false;
    if (stopFnRef.current) { stopFnRef.current(); stopFnRef.current = null; }
  }, []);

  const playTone = useCallback((tone: FocusSettings['soundTone'], volume: number, ctx: AudioContext): () => void => {
    // Returns a stop function
    const gainNode = ctx.createGain();
    gainNode.connect(ctx.destination);
    gainNode.gain.setValueAtTime(0, ctx.currentTime);

    const nodes: AudioNode[] = [gainNode];
    let stopped = false;

    const stop = () => {
      if (stopped) return;
      stopped = true;
      gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
      setTimeout(() => {
        try {
          nodes.forEach(n => { if ('stop' in n) (n as OscillatorNode).stop(); });
        } catch {
          // ignore errors when stopping already-stopped nodes
        }
      }, 350);
    };

    if (tone === 'bell') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 2);
      osc.connect(gainNode);
      osc.start(ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume * 0.6, ctx.currentTime + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3);
      nodes.push(osc);
      // Repeat every 3.5s
      const interval = setInterval(() => {
        if (stopped) { clearInterval(interval); return; }
        const o2 = ctx.createOscillator();
        const g2 = ctx.createGain();
        o2.type = 'sine'; o2.frequency.value = 880;
        o2.connect(g2); g2.connect(ctx.destination);
        g2.gain.setValueAtTime(volume * 0.6, ctx.currentTime);
        g2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2);
        o2.start(ctx.currentTime); o2.stop(ctx.currentTime + 2.5);
      }, 3500);
      setTimeout(() => { clearInterval(interval); stop(); }, 8000);
    } else if (tone === 'chime') {
      const freqs = [880, 1047, 1319, 1047, 880];
      freqs.forEach((freq, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = freq;
        o.connect(g); g.connect(ctx.destination);
        const t = ctx.currentTime + i * 0.4;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(volume * 0.5, t + 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
        o.start(t); o.stop(t + 1);
        nodes.push(o);
      });
      // Repeat
      setTimeout(() => {
        if (stopped) return;
        freqs.forEach((freq, i) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = 'sine'; o.frequency.value = freq;
          o.connect(g); g.connect(ctx.destination);
          const t = ctx.currentTime + i * 0.4;
          g.gain.setValueAtTime(0, t);
          g.gain.linearRampToValueAtTime(volume * 0.5, t + 0.05);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
          o.start(t); o.stop(t + 1);
        });
      }, 3000);
      setTimeout(() => stop(), 8000);
    } else if (tone === 'digital') {
      let beepCount = 0;
      const beep = () => {
        if (stopped || beepCount >= 6) { stop(); return; }
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'square'; o.frequency.value = 440 + (beepCount % 2) * 110;
        o.connect(g); g.connect(ctx.destination);
        g.gain.setValueAtTime(volume * 0.3, ctx.currentTime);
        g.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.15);
        o.start(ctx.currentTime); o.stop(ctx.currentTime + 0.2);
        beepCount++;
        setTimeout(beep, beepCount < 3 ? 300 : 1000);
      };
      beep();
    } else {
      // gentle
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = 528;
      o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0, ctx.currentTime);
      g.gain.linearRampToValueAtTime(volume * 0.4, ctx.currentTime + 0.5);
      g.gain.linearRampToValueAtTime(volume * 0.2, ctx.currentTime + 3);
      g.gain.linearRampToValueAtTime(0, ctx.currentTime + 6);
      o.start(ctx.currentTime); o.stop(ctx.currentTime + 6.5);
      nodes.push(o);
      setTimeout(() => stop(), 7000);
    }

    return stop;
  }, []);

  const playAlarm = useCallback((tone: FocusSettings['soundTone'], volume: number) => {
    if (isPlayingRef.current) return; // prevent double-play
    isPlayingRef.current = true;
    const ctx = getCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().then(() => {
        stopFnRef.current = playTone(tone, volume, ctx);
      });
    } else {
      stopFnRef.current = playTone(tone, volume, ctx);
    }
    // Auto-stop after 10s
    setTimeout(() => { if (isPlayingRef.current) stopAlarm(); }, 10000);
  }, [getCtx, playTone, stopAlarm]);

  const testSound = useCallback((tone: FocusSettings['soundTone'], volume: number) => {
    const ctx = getCtx();
    const resume = ctx.state === 'suspended' ? ctx.resume() : Promise.resolve();
    resume.then(() => {
      const stop = playTone(tone, volume, ctx);
      setTimeout(() => { if (stop) stop(); }, 2500);
    });
  }, [getCtx, playTone]);

  return { playAlarm, stopAlarm, testSound, unlockAudio, isPlaying: () => isPlayingRef.current };
};
