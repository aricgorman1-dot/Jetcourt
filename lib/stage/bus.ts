/** Lets page components talk to the 3D stage without importing Three.js. */
export type Slot = 0 | 1 | 2;
type Events = { club: number; shoot: { slot: Slot; keeper: Slot } };
const target = typeof window === "undefined" ? null : new EventTarget();

export const bus = {
  emit<K extends keyof Events>(type: K, detail: Events[K]) {
    target?.dispatchEvent(new CustomEvent(type, { detail }));
  },
  on<K extends keyof Events>(type: K, fn: (d: Events[K]) => void) {
    const h = (e: Event) => fn((e as CustomEvent<Events[K]>).detail);
    target?.addEventListener(type, h);
    return () => target?.removeEventListener(type, h);
  },
};
