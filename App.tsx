
import React, { useState } from 'react';
import { 
  Sparkles, Loader2, Orbit, ScrollText, Gem, Hexagon, Zap, Star, Compass, Telescope, Atom, 
  ShieldAlert, MapPin, Anchor, Skull, Globe, Flame, Sun as SunIcon, Navigation, Crown, Clock,
  Layers, Activity
} from 'lucide-react';
import { generateEsotericProfile } from './services/geminiService';
import { BirthData, EsotericProfile } from './types';
import { EsotericWheel } from './components/EsotericWheel';
import { BodyGraph } from './components/BodyGraph';
import { RaysDistribution } from './components/RaysDistribution';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<EsotericProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [timePeriod, setTimePeriod] = useState<'AM' | 'PM'>('AM');

  const [formData, setFormData] = useState<BirthData>({
    fullName: '',
    birthDate: '',
    birthTime: '12:00',
    country: '',
    city: '',
    latitude: undefined,
    longitude: undefined
  });

  const detectLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setFormData(prev => ({...prev, latitude: pos.coords.latitude, longitude: pos.coords.longitude}));
      }, () => setError("Permiso de GPS denegado. Ingrese coordenadas manualmente."));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    let [h, m] = formData.birthTime.split(':').map(Number);
    if (timePeriod === 'PM' && h < 12) h += 12;
    if (timePeriod === 'AM' && h === 12) h = 0;
    
    const birthData = { ...formData, birthTime: `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}` };

    try {
      const result = await generateEsotericProfile(birthData);
      setProfile(result);
    } catch (err: any) {
      setError("Las corrientes akáshicas están inestables. Verifique su conexión y datos de nacimiento.");
    } finally {
      setLoading(false);
    }
  };

  const rayChartData = profile ? [
    { name: 'R1', value: 80, label: 'Voluntad' },
    { name: 'R2', value: 95, label: 'Amor' },
    { name: 'R3', value: 70, label: 'Inteligencia' },
    { name: 'R4', value: 60, label: 'Armonía' },
    { name: 'R5', value: 85, label: 'Ciencia' },
    { name: 'R6', value: 50, label: 'Devoción' },
    { name: 'R7', value: 75, label: 'Orden' },
  ] : [];

  return (
    <div className="min-h-screen pb-20 overflow-x-hidden text-slate-200">
      <header className="relative py-20 text-center border-b border-white/5 bg-black/40">
        <div className="absolute inset-0 shimmer opacity-5 pointer-events-none" />
        <Compass className="w-16 h-16 text-amber-500 mx-auto mb-4 animate-[spin_10s_linear_infinite]" />
        <h1 className="text-4xl md:text-6xl font-cinzel font-bold text-white mb-2 tracking-tighter">Cosmic Soul Architect</h1>
        <p className="text-amber-500/50 font-cinzel text-xs tracking-[0.4em] uppercase">
          Alice Bailey • Qaballah • Human Design • v2.1 Fixed
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Formulario Lateral */}
        <aside className="lg:col-span-4">
          <div className="glass-panel rounded-3xl p-8 sticky top-8 border-amber-500/10 shadow-2xl bg-slate-950/40">
            <h2 className="text-xl font-cinzel text-amber-500 flex items-center gap-2 mb-6">
              <Zap className="w-5 h-5 fill-amber-500" /> Portal de Invocación
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-[10px] font-cinzel text-slate-500 uppercase block mb-1">Identidad del Alma</label>
                <input type="text" placeholder="Nombre completo..." required className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-3 text-sm focus:border-amber-500 outline-none transition-all" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-cinzel text-slate-500 uppercase block mb-1">Fecha</label>
                  <input type="date" required className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-3 text-xs outline-none" value={formData.birthDate} onChange={e => setFormData({...formData, birthDate: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-cinzel text-slate-500 uppercase block mb-1">Hora & Periodo</label>
                  <div className="flex gap-2">
                    <input type="time" required className="flex-1 bg-slate-900/50 border border-white/10 rounded-xl p-3 text-xs outline-none" value={formData.birthTime} onChange={e => setFormData({...formData, birthTime: e.target.value})} />
                    <select className="bg-slate-900/50 border border-white/10 rounded-xl p-3 text-[10px] font-bold outline-none cursor-pointer" value={timePeriod} onChange={e => setTimePeriod(e.target.value as any)}>
                      <option>AM</option>
                      <option>PM</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-2 border-t border-white/5">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-cinzel text-slate-500 uppercase tracking-widest">Localización Geodésica</span>
                  <button type="button" onClick={detectLocation} className="text-[10px] text-amber-500 flex items-center gap-1 hover:text-amber-400"><Navigation className="w-3 h-3"/> GPS</button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="País" className="bg-slate-900/50 border border-white/10 rounded-xl p-3 text-xs" value={formData.country} onChange={e => setFormData({...formData, country: e.target.value})} />
                  <input type="text" placeholder="Ciudad" className="bg-slate-900/50 border border-white/10 rounded-xl p-3 text-xs" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="number" step="any" placeholder="Latitud" className="bg-slate-900/20 border border-white/5 rounded-xl p-2 text-[10px] text-slate-400" value={formData.latitude || ''} onChange={e => setFormData({...formData, latitude: parseFloat(e.target.value)})} />
                  <input type="number" step="any" placeholder="Longitud" className="bg-slate-900/20 border border-white/5 rounded-xl p-2 text-[10px] text-slate-400" value={formData.longitude || ''} onChange={e => setFormData({...formData, longitude: parseFloat(e.target.value)})} />
                </div>
              </div>

              <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-amber-900 to-amber-700 py-4 rounded-xl font-cinzel text-white flex justify-center items-center gap-2 hover:from-amber-800 transition-all disabled:opacity-50">
                {loading ? <Loader2 className="animate-spin" /> : "Iniciar Cálculo Esotérico"}
              </button>
            </form>
          </div>
        </aside>

        {/* Resultados */}
        <section className="lg:col-span-8">
          {error && <div className="p-8 glass-panel rounded-3xl border-red-500/20 text-red-400 text-center font-cinzel uppercase tracking-widest">{error}</div>}
          
          {!profile && !loading && (
            <div className="flex flex-col items-center justify-center h-full min-h-[400px] opacity-10 space-y-6">
              <Star className="w-24 h-24 animate-pulse" />
              <p className="font-cinzel tracking-[0.8em] uppercase text-xl">Silentium</p>
            </div>
          )}

          {profile && (
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              
              {/* EJE DE ENCARNACIÓN */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-panel p-8 rounded-3xl border-emerald-500/20 bg-gradient-to-br from-emerald-950/20 to-transparent">
                  <div className="flex items-center gap-3 mb-4">
                    <Globe className="w-8 h-8 text-emerald-400" />
                    <h3 className="font-cinzel text-lg text-white">Encarnación Física (Tierra)</h3>
                  </div>
                  <div className="text-3xl font-cinzel text-white mb-2">Casa {profile.keyEsotericAnchors.physicalIncarnationEarth.house} - {profile.keyEsotericAnchors.physicalIncarnationEarth.sign}</div>
                  <p className="text-xs text-slate-300 italic leading-relaxed">"{profile.keyEsotericAnchors.physicalIncarnationEarth.mandate}"</p>
                </div>

                <div className="glass-panel p-8 rounded-3xl border-amber-500/20 bg-gradient-to-br from-amber-950/20 to-transparent">
                  <div className="flex items-center gap-3 mb-4">
                    <SunIcon className="w-8 h-8 text-amber-500" />
                    <h3 className="font-cinzel text-lg text-white">Origen Akáshico (Sol-Vulcano)</h3>
                  </div>
                  <div className="text-3xl font-cinzel text-white mb-2">Sol Casa {profile.keyEsotericAnchors.akashicOriginAxis.sunHouse}</div>
                  <p className="text-xs text-slate-300 italic leading-relaxed">"{profile.keyEsotericAnchors.akashicOriginAxis.originStarMessage}"</p>
                </div>
              </div>

              {/* DISEÑO HUMANO & QABALLAH */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div className="glass-panel p-8 rounded-[3rem] border-amber-500/10">
                  <h2 className="text-xl font-cinzel text-amber-500 mb-6 flex items-center gap-2"><Activity className="w-5 h-5" /> Matriz de Forma</h2>
                  <BodyGraph centers={profile.qaballahMatrix.map(q => ({ name: q.centerName, defined: q.state.toLowerCase().includes('activo') || q.state.toLowerCase().includes('despierto') }))} />
                  <div className="mt-8 space-y-2">
                    <p className="text-xs font-cinzel text-amber-500/60 uppercase tracking-widest">Tipo de Vehículo</p>
                    <p className="text-xl font-cinzel text-white">{profile.humanDesign.type}</p>
                    <p className="text-[10px] text-slate-500 font-cinzel tracking-widest uppercase mt-4">Cruz de Encarnación</p>
                    <p className="text-xs italic text-slate-400">"{profile.humanDesign.incarnationCross}"</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="glass-panel p-8 rounded-[2rem] border-purple-500/20">
                    <h2 className="text-xl font-cinzel text-purple-400 mb-6 flex items-center gap-2"><Layers className="w-5 h-5" /> Senderos del Árbol</h2>
                    <div className="space-y-4 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                      {profile.qaballahMatrix.map((item, idx) => (
                        <div key={idx} className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-all">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[10px] font-cinzel text-purple-400 uppercase tracking-widest">{item.sephirah}</span>
                            <span className="text-[9px] text-slate-500">Rayo {item.associatedRay}</span>
                          </div>
                          <p className="text-sm font-cinzel text-white mb-1">{item.centerName}</p>
                          <p className="text-[10px] text-slate-400 italic">"{item.state}"</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="glass-panel p-8 rounded-[2rem] border-emerald-500/20">
                    <h2 className="text-xl font-cinzel text-emerald-400 mb-4 flex items-center gap-2"><Anchor className="w-5 h-5" /> Rayo del Alma</h2>
                    <div className="text-4xl font-cinzel text-white mb-2">Rayo {profile.soulRay.rayNumber}</div>
                    <p className="text-xs font-cinzel text-emerald-500 uppercase tracking-[0.4em] mb-4">{profile.soulRay.name}</p>
                    <p className="text-xs text-slate-400 leading-relaxed italic">"{profile.soulRay.description}"</p>
                  </div>
                </div>
              </div>

              {/* RUEDA & DISTRIBUCIÓN */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
                <div className="md:col-span-7">
                  <EsotericWheel planets={profile.esotericAstrology.allPlanets} risingSign={profile.esotericAstrology.risingSign} />
                </div>
                <div className="md:col-span-5 space-y-6">
                  <h3 className="font-cinzel text-amber-500 text-lg tracking-widest uppercase mb-4">Análisis del Espectro</h3>
                  <RaysDistribution data={rayChartData} />
                  <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                    <h4 className="text-[10px] font-cinzel text-slate-500 uppercase tracking-widest mb-2">Estado Akáshico</h4>
                    <p className="text-sm font-light italic leading-relaxed text-slate-300">"{profile.masterWisdom.soulState}"</p>
                  </div>
                </div>
              </div>

              {/* DHWAL KHUL MESSAGE */}
              <section className="relative p-16 rounded-[4rem] border border-amber-500/10 bg-black/40 text-center overflow-hidden">
                <ScrollText className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 text-amber-500 opacity-[0.03] pointer-events-none" />
                <h2 className="text-3xl font-cinzel text-white tracking-[0.4em] mb-8 uppercase">Sabiduría Hierárquica</h2>
                <p className="text-xl font-light italic leading-relaxed text-slate-300 max-w-3xl mx-auto drop-shadow-lg">
                  "{profile.masterWisdom.djwhalKhulMessage}"
                </p>
              </section>

            </div>
          )}
        </section>
      </main>
      
      <footer className="mt-40 pb-20 text-center opacity-20 hover:opacity-100 transition-opacity">
        <p className="font-cinzel text-[10px] tracking-[1em] uppercase text-slate-500">Ancient Future Wisdom Engine • Alice Bailey Authorized Methodology</p>
      </footer>
    </div>
  );
};

export default App;
