import { useEffect } from "react";

export function useGoogleFont(fontName) {
    useEffect(() => {
        if (!fontName) return;

        const id = `google-font-${fontName.replace(/\s+/g, '-')}`;
        if (document.getElementById(id)) return; // don’t inject twice

        const link = document.createElement("link");
        link.id = id;
        link.rel = "stylesheet";
        link.href = `https://fonts.googleapis.com/css2?family=${fontName.replace(/\s+/g, '+')}&display=swap`;
        document.head.appendChild(link);
    }, [fontName]);
}
