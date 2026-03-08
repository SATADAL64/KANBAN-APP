import { useEffect, useRef } from 'react';

export function useLenis() {
    const initialized = useRef(false);

    useEffect(() => {
        if (initialized.current) return;
        initialized.current = true;

        let lenis: any = null;
        let rafId: number;

        async function init() {
            try {
                const Lenis = (await import('lenis')).default;
                lenis = new Lenis({
                    duration: 1.2,
                    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                    smoothWheel: true,
                });

                function raf(time: number) {
                    lenis.raf(time);
                    rafId = requestAnimationFrame(raf);
                }
                rafId = requestAnimationFrame(raf);
            } catch (e) {
                console.warn('Lenis init failed:', e);
            }
        }

        init();

        return () => {
            if (lenis) lenis.destroy();
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);
}
