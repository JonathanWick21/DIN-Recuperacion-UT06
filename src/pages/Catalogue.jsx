import { useRef } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CharacterCard from '../components/CharacterCard';
import { useApi } from '../hooks/useApi';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';

export default function Catalogue() {

  const { data: personajes, loading, error } = useApi();
  const { isListening, transcript, error: voiceError, startListening, setTranscript } = useVoiceRecognition();
  
  const touchStartX = useRef(null);

  if (loading) return <p className="text-center py-20">Leyendo los archivos del Cosmere...</p>;
  if (error) return <p className="text-center py-20 text-red-500">Error: {error}</p>;

  const personajesFiltrados = transcript 
        ? personajes.filter(p => p.nombre.toLowerCase().includes(transcript.toLowerCase()))
        : personajes;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (!touchStartX.current) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchEndX - touchStartX.current;

    if (diffX > 100){
      startListening();
    }
    touchStartX.current = null;
  };

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-10 min-h-screen">
        <h2 className="text-3xl font-bold mb-8 border-l-4 border-amber-600 pl-4" tabIndex="0">
          Archivo de Personajes y Objetos
        </h2>

        <div 
            className="mb-8 p-4 bg-slate-50 border border-slate-200 rounded-xl"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            <div className="flex flex-col md:flex-row gap-4 items-center">
                <input 
                    type="text" 
                    placeholder="Buscar..."
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    className="flex-grow w-full pl-4 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-amber-500 focus:outline-none"
                />

                <button 
                    onClick={startListening}
                    className={`md:w-auto w-full px-6 py-3 rounded-lg font-bold transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-amber-100 text-amber-800 border border-amber-300'}`}
                >
                    {isListening ? '🎙️ Escuchando...' : '🎤 Buscar por voz'}
                </button>
            </div>

            <p className="text-sm text-slate-500 mt-3 md:hidden font-medium text-center">
               Desliza → para buscar por voz
            </p>
            
            {voiceError && <p className="text-red-600 text-sm mt-2">⚠️ {voiceError}</p>}
        </div>
        {/* --- FIN AÑADIDO --- */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8" role="list">
          {/* CORREGIDO: Cambiado 'personajes.map' por 'personajesFiltrados.map' para que el filtro funcione */}
          {personajesFiltrados.map(character => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}