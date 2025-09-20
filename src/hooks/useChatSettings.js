import { useState } from "react";

// Manage chat settings and trigger onChange when settings change
export function useChatSettings() {
  const [settings, setSettings] = useState({
    system: "You are a helpful assistant.",
    temperature: 0.7,
    top_p: 1,
    max_tokens: 512,
  });
  return [settings, setSettings];
}
