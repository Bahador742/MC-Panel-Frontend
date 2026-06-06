import { useState, useCallback } from "react";

export function useClipboard() {
  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);

      return true;
    } catch (err) {
      return false;
    }
  }, []);

  return { copy };
}
