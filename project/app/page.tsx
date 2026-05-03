import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0805] text-[#E8D5A3] flex flex-col items-center justify-center p-6">
      <div className="max-w-xl text-center">
        {/* Logo */}
        <svg viewBox="0 0 90 90" className="w-20 h-20 mx-auto mb-6">
          <circle cx="45" cy="45" r="40" stroke="#D4A017" strokeWidth="1.2" strokeDasharray="4 3" fill="none"/>
          <polygon points="45,8 53,38 83,45 53,52 45,82 37,52 7,45 37,38" fill="none" stroke="#F2C94C" strokeWidth="1.3"/>
          <circle cx="45" cy="45" r="6" fill="#D4A017" opacity="0.8"/>
        </svg>
        
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#F2C94C] mb-2 tracking-wider" style={{ textShadow: '0 0 30px rgba(212,160,23,.3)' }}>
          NAHUAL
        </h1>
        <p className="text-sm tracking-[0.28em] text-[#C4A96E] uppercase mb-8">
          El Sendero del Cultivador
        </p>
        
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#D4A017] to-transparent mb-8" />
        
        <p className="text-[#C4A96E] mb-6 leading-relaxed">
          Un juego de rol narrativo de cultivo espiritual ambientado en un México moderno donde tecnología y ki conviven. 
          Despierta tu espíritu animal y recorre el sendero del poder.
        </p>
        
        <div className="bg-[#1a1008] border border-[#D4A017]/20 p-6 mb-8">
          <h2 className="text-[#F2C94C] font-serif text-sm tracking-widest mb-4">✦ CARACTERÍSTICAS ✦</h2>
          <ul className="text-left text-sm space-y-2 text-[#C4A96E]">
            <li>🐆 <strong className="text-[#E8D5A3]">6 Espíritus Animales</strong> — Jaguar, Águila, Quetzal, Serpiente, Coyote, Murciélago</li>
            <li>⚔️ <strong className="text-[#E8D5A3]">Sistema de Cultivo</strong> — Progresa desde Novato hasta Divino</li>
            <li>🎲 <strong className="text-[#E8D5A3]">Narrativa Dinámica</strong> — IA que adapta la historia a tus decisiones</li>
            <li>📱 <strong className="text-[#E8D5A3]">100% Móvil</strong> — Funciona perfecto en Android y cualquier navegador</li>
            <li>💚 <strong className="text-[#4CAF7D]">GRATIS</strong> — Usa la API gratuita de Google Gemini</li>
          </ul>
        </div>
        
        <Link 
          href="/nahual.html"
          className="inline-block font-serif text-lg tracking-widest uppercase text-[#0a0805] bg-gradient-to-r from-[#D4A017] to-[#F2C94C] px-10 py-4 font-bold transition-all hover:shadow-[0_4px_30px_rgba(212,160,23,.7)] hover:-translate-y-0.5"
          style={{ clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)' }}
        >
          ✦ JUGAR AHORA ✦
        </Link>
        
        <div className="mt-8 p-4 border border-[#4CAF7D]/30 bg-[#4CAF7D]/10">
          <p className="text-xs text-[#4CAF7D]">
            💡 <strong>Tip:</strong> Necesitarás una API Key gratuita de Google Gemini. 
            El juego te guiará para obtenerla en segundos.
          </p>
        </div>
        
        <p className="mt-8 text-xs text-[#7A6A55]">
          También puedes descargar el archivo HTML y jugarlo offline en cualquier dispositivo.
        </p>
      </div>
    </main>
  )
}
