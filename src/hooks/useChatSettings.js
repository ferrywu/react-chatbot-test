import { useEffect, useRef, useState } from "react";

// Manage chat settings and trigger onChange when settings change
export function useChatSettings(onChange) {
  const [settings, setSettings] = useState({
    system: "You are a helpful assistant.",
    temperature: 0.7,
    top_p: 1,
    max_tokens: 512,
  });

  // Always use the latest onChange without triggering effect
  const stableOnChange = useRef(onChange);
  useEffect(() => {
    stableOnChange.current = onChange;
  }, [onChange]);

  // Trigger onChange only when settings change
  useEffect(() => {
    stableOnChange.current(settings);
  }, [settings]);

  return [settings, setSettings];
}
