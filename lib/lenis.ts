import type Lenis from "lenis";

/** Module-level store so the nav can reach the Lenis instance without globals. */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

export const getLenis = () => instance;
