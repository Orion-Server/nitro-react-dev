import {useState} from "react";
import React from "react";
import {useEffect} from "react";
import {Base} from "common";

const phrases = `
Silêncio, Bloob está pensando.
Silêncio, Nick está trabalhando.
I | OREO.
Como pode ser tão lindo?
Seletores? Quase lá.
Que interface linda de wired...
Não, Bloob, não tem nada de errado com a interface.
Nick, você é um gênio.
Cezar! Gatão! Bonito e gostosão!
Bloob, você é um gênio.
Cezar, você é um gênio.
Astro, eu te amo.
Astro volta pelo amor de Deus.
"Tá pensando que eu faço hotel bugado?" - Nick, 2024
O melhor chá é o de Hibisco.
`.split('\n').filter(Boolean);

export const LoadingRandomMessage = React.memo(() => {
    const [message, setMessage] = useState(phrases[Math.floor(Math.random() * phrases.length)]);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessage(phrases[Math.floor(Math.random() * phrases.length)]);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    if (message == "Não, Bloob, não tem nada de errado com a interface.") {
        return <Base className={'loading-message'} style={{transform: "rotate(3deg)"}}>{message}</Base>;
    }

    return <Base className={'loading-message'}>{message}</Base>;
})
