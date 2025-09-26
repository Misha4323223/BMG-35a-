import { useState, useEffect, createContext, useContext } from "react";

interface HologramContextType {
  isVisible: boolean;
  isStreaming: boolean;
  isListening: boolean;
  chatType: "general" | "private" | "design" | "wholesale";
  showHologram: () => void;
  hideHologram: () => void;
  toggleHologram: () => void;
  setStreamingState: (streaming: boolean) => void;
  setListeningState: (listening: boolean) => void;
  setChatType: (type: "general" | "private" | "design" | "wholesale") => void;
}

const HologramContext = createContext<HologramContextType | undefined>(undefined);

const HOLOGRAM_STORAGE_KEY = "hologram-visibility";

export function useHologramState() {
  // Load visibility state from localStorage
  const [isVisible, setIsVisible] = useState(() => {
    try {
      const saved = localStorage.getItem(HOLOGRAM_STORAGE_KEY);
      return saved ? JSON.parse(saved) : true; // По умолчанию показываем голограмму
    } catch {
      return true;
    }
  });

  const [isStreaming, setIsStreaming] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [chatType, setChatType] = useState<"general" | "private" | "design" | "wholesale">("wholesale");

  // Save visibility state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(HOLOGRAM_STORAGE_KEY, JSON.stringify(isVisible));
    } catch (error) {
      console.error("Failed to save hologram visibility:", error);
    }
  }, [isVisible]);

  const showHologram = () => setIsVisible(true);
  const hideHologram = () => setIsVisible(false);
  const toggleHologram = () => setIsVisible(!isVisible);
  const setStreamingState = (streaming: boolean) => setIsStreaming(streaming);
  const setListeningState = (listening: boolean) => setIsListening(listening);

  return {
    isVisible,
    isStreaming,
    isListening,
    chatType,
    showHologram,
    hideHologram,
    toggleHologram,
    setStreamingState,
    setListeningState,
    setChatType
  };
}

export const HologramProvider = HologramContext.Provider;

export function useHologram() {
  const context = useContext(HologramContext);
  if (context === undefined) {
    throw new Error("useHologram must be used within a HologramProvider");
  }
  return context;
}