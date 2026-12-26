import { useSyncExternalStore } from "react";
import { APPS } from "@/data/apps";

// Which app the stage shows. Shared, so the hero's index can open an app in the section below.
let picked = APPS.en[0].slug;
const listeners = new Set<() => void>();

export function pickApp(slug: string) {
  if (slug === picked) return;
  picked = slug;
  listeners.forEach((notify) => notify());
}

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

export const usePickedApp = () => useSyncExternalStore(subscribe, () => picked, () => picked);
