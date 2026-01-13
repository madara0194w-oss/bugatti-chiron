import { useEffect, useState, useRef } from "react";

export function useResizeObserver<T extends HTMLElement>(
    callback?: (entry: ResizeObserverEntry) => void
) {
    const ref = useRef<T>(null);
    const [size, setSize] = useState({ width: 0, height: 0 });

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new ResizeObserver((entries) => {
            if (!entries || entries.length === 0) return;
            const entry = entries[0];
            const { width, height } = entry.contentRect;
            setSize({ width, height });
            if (callback) callback(entry);
        });

        observer.observe(element);
        return () => observer.disconnect();
    }, [callback]);

    return { ref, size };
}
