import { useState } from "react";

// Manage UI behavior settings like loading style and typing animation
export function useUISettings() {
  const [settings, setSettings] = useState({
    loadingStyle: "dots",
    typingEnabled: true,
  });
  return [settings, setSettings];
}
