import { useState, useEffect, useCallback } from "react";

export const useVoiceRecognition = () => {

    //Para poder dibujar cuando esta "escuchando"
    const [isListening, setIsListening] = useState(false);
    //Para el texto que reconoce
    const [transcript, setTranscript] = useState("");
    const [error, setError] = useState(null);

    const startListening = useCallback(() => {
        //Usamos la herramienta de voz del navegador, algunso tienen el de webkit
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (!SpeechRecognition) {
            setError("Tu navegador no soporta reconocimiento de voz.");
            return;
        }

        //Creamos el escuchador, lo ponemos en español y que no escuche todo el rato, sino que pare
        const recognition = new SpeechRecognition();
        recognition.lang = "es-ES";
        recognition.continuous = false;

        recognition.onstart = () => {
            setIsListening(true);
            setError(null);
        };

        //Aqui es donde cogemos el texto, el segundo [0] es porque el array de resultados tiene por cada uno un array
        // con los mas probables por asi decir, pues el primero seria el mas probable, cogemos ese
        recognition.onresult = (event) => {
            const text = event.results[0][0].transcript;
            setTranscript(text);
        };

        recognition.onerror = (event) => {
            setError("Error en el reconocimiento: " + event.error);
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.start();
    }, []);

    return { isListening, transcript, error, startListening, setTranscript };
};