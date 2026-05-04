import React, { useState, useEffect, useMemo } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Flame, 
  Droplets, 
  Dumbbell, 
  Apple, 
  Moon, 
  Heart,
  Award,
  TrendingUp,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

// Pillars of the Challenge
interface Pillar {
  id: string;
  label: string;
  icon: React.ElementType;
  desc: string;
}

const PILLARS: Pillar[] = [
  { id: 'diet', label: 'Alimentação', icon: Apple, desc: 'Seguiu o plano ou voltou após errar' },
  { id: 'exercise', label: 'Exercício', icon: Dumbbell, desc: 'Realizou pelo menos 15 minutos' },
  { id: 'water', label: 'Água', icon: Droplets, desc: 'Atingiu a meta de hidratação' },
  { id: 'sleep', label: 'Sono', icon: Moon, desc: 'Noite minimamente adequada' }
];

const DAILY_QUOTES = [
  "Não esqueça por que você começou",
  "Você não precisa recomeçar, só continuar",
  "Voltar rápido é o que muda o jogo",
  "Feito é melhor que perfeito",
  "Constância constrói o resultado",
  "Você já provou que consegue",
  "O progresso é silencioso, mas real",
  "Um dia de cada vez, uma escolha por vez",
  "Sua disciplina é sua liberdade",
  "O esforço de hoje é o orgulho de amanhã",
  "Pequenas vitórias levam a grandes destinos",
  "Não pare até se orgulhar",
  "Cada check-in é um voto na sua nova versão",
  "A consistência vence a perfeição",
  "Respeite o seu processo",
  "Seja mais forte que sua melhor desculpa",
  "Foco no que você pode controlar hoje",
  "Sua saúde é o seu maior investimento",
  "Mantenha a calma e beba água",
  "O descanso também faz parte do treino",
  "Você está a um check-in de se sentir melhor"
];

const SUPPORT_MESSAGES = [
  {
    title: "Respira.",
    body: "Você não chegou até aqui pra desistir agora. Amanhã é uma nova oportunidade de florescer."
  },
  {
    title: "Um tropeço não é o fim.",
    body: "O que define seu sucesso não é a perfeição, mas a sua capacidade de recomeçar logo após falhar."
  },
  {
    title: "Seja gentil consigo.",
    body: "Dias difíceis aparecem, mas eles não anulam todo o progresso que você já fez até aqui."
  },
  {
    title: "Foque no próximo passo.",
    body: "Não olhe para a montanha inteira hoje. Apenas tome uma decisão melhor na próxima refeição ou hora."
  },
  {
    title: "Sua versão futura agradece.",
    body: "Escolher continuar quando é difícil é o que realmente transforma seu corpo e sua mente."
  },
  {
    title: "A disciplina é um músculo.",
    body: "Hoje é o dia de treinar sua resiliência. Você é muito mais forte do que a sua vontade de parar."
  },
  {
    title: "Amanhã é um novo dia.",
    body: "Durma bem, descanse a mente e acorde com a página em branco. O desafio continua e eu acredito em você."
  },
  {
    title: "A constância é teimosa.",
    body: "Não precisa ser o seu melhor dia, só precisa ser um dia em que você não abandonou o barco."
  }
];

type ProgressData = Record<string, boolean>;

export default function App() {
  const [currentDay, setCurrentDay] = useState(1);
  const [view, setView] = useState<'check-in' | 'calendar'>('check-in');
  const [progress, setProgress] = useState<ProgressData>({}); 
  const [isLoaded, setIsLoaded] = useState(false);
  const [showHardModal, setShowHardModal] = useState(false);
  const [supportIndex, setSupportIndex] = useState(0);

  // Persistence logic
  useEffect(() => {
    try {
      const saved = localStorage.getItem('desafio_constancia_21d');
      if (saved) {
        setProgress(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Erro ao carregar dados", e);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('desafio_constancia_21d', JSON.stringify(progress));
    }
  }, [progress, isLoaded]);

  const handleShowSupport = () => {
    const nextIndex = Math.floor(Math.random() * SUPPORT_MESSAGES.length);
    setSupportIndex(nextIndex);
    setShowHardModal(true);
  };

  const togglePillar = (day: number, pillarId: string) => {
    const key = `day${day}-${pillarId}`;
    setProgress(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const getDayStats = (day: number) => {
    const completedCount = PILLARS.filter(p => progress[`day${day}-${p.id}`]).length;
    const percent = (completedCount / PILLARS.length) * 100;
    return { count: completedCount, percent };
  };

  const globalStats = useMemo(() => {
    let totalFullDays = 0;
    let currentStreak = 0;
    let maxDayReached = 1;

    for (let d = 1; d <= 21; d++) {
      const { count } = getDayStats(d);
      if (count === PILLARS.length) totalFullDays++;
      
      if (count > 0) {
        currentStreak++;
        maxDayReached = d;
      }
    }

    let totalProgress = 0;
    for(let d = 1; d <= 21; d++) {
      totalProgress += getDayStats(d).percent;
    }
    const avgProgress = Math.round(totalProgress / 21);
    const isChallengeComplete = totalFullDays === 21;

    return { avgProgress, totalFullDays, currentStreak, maxDayReached, isChallengeComplete };
  }, [progress]);

  if (!isLoaded) return null;

  const currentDayStats = getDayStats(currentDay);
  
  const getFeedbackMessage = (percent: number) => {
    if (percent === 100) return {
      title: "Perfeito não é o objetivo… mas hoje você chegou lá 🔥",
      body: "Continue assim. É isso que constrói resultado."
    };
    if (percent >= 75) return {
      title: "Você está no caminho certo.",
      body: "Não é sobre perfeição, é sobre continuar."
    };
    if (percent >= 50) return {
      title: "Mesmo com dificuldades, você apareceu.",
      body: "Isso já te coloca à frente de quem desistiu."
    };
    return {
      title: "Hoje não foi perfeito… e está tudo bem.",
      body: "O importante é não abandonar. Volte amanhã."
    };
  };

  const feedback = getFeedbackMessage(currentDayStats.percent);

  return (
    <div className="w-full max-w-md mx-auto bg-brand-bg min-h-screen font-sans text-brand-dark pb-12 shadow-inner overflow-x-hidden">
      
      {/* Header Fixo */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-brand-dark text-brand-bg p-4 shadow-md sticky top-0 z-50 flex flex-col items-center"
      >
        <span className="font-serif text-lg tracking-tight">Stefani Moreira</span>
        <span className="text-[8px] font-bold uppercase tracking-[0.3em] opacity-80 -mt-1">Nutricionista</span>
        <div className="mt-2 text-[9px] font-bold uppercase tracking-widest bg-brand-gold/20 px-3 py-0.5 rounded-full text-brand-gold">
          Dia {globalStats.maxDayReached} de 21
        </div>
      </motion.div>

      <div className="p-6 space-y-6">
        
        {/* Status Section */}
        <motion.section 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-[2rem] p-6 shadow-sm border border-brand-gold/10"
        >
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-2xl font-serif text-brand-dark leading-none">Minha Constância</h2>
              <p className="text-brand-medium text-[10px] uppercase font-bold mt-1 tracking-wider opacity-70">Média Geral: {globalStats.avgProgress}%</p>
            </div>
            <div className="bg-brand-gold/10 text-brand-gold p-3 rounded-2xl flex flex-col items-center">
              <Flame size={20} className="fill-brand-gold" />
              <span className="text-xs font-black">{globalStats.currentStreak}d</span>
            </div>
          </div>
          
          <div className="w-full bg-brand-bg h-2 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(globalStats.maxDayReached / 21) * 100}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="bg-brand-gold h-full rounded-full"
            />
          </div>
          <p className="text-[10px] text-brand-medium font-bold text-right mt-2 opacity-60">{globalStats.totalFullDays} dias completos</p>
        </motion.section>

        {/* Day Selector */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar py-2">
          {Array.from({ length: 21 }, (_, i) => i + 1).map(day => {
            const { percent } = getDayStats(day);
            return (
              <button
                key={day}
                id={`day-select-${day}`}
                onClick={() => setCurrentDay(day)}
                className={cn(
                  "flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm transition-all border-2",
                  currentDay === day 
                    ? "bg-brand-dark border-brand-dark text-white shadow-lg scale-105" 
                    : percent === 100 
                      ? "bg-brand-gold/10 border-brand-gold/30 text-brand-gold underline decoration-2 underline-offset-4"
                      : "bg-white border-brand-bg text-brand-dark/20"
                )}
              >
                {day}
              </button>
            );
          })}
        </div>

        {/* Content Areas */}
        <AnimatePresence mode="wait">
          {globalStats.isChallengeComplete ? (
            <motion.div
              key="completion-view"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-brand-dark text-brand-bg rounded-[3rem] p-10 text-center space-y-8 shadow-2xl relative overflow-hidden border-4 border-brand-gold/20"
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-gold/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-gold/10 rounded-full blur-3xl" />
              
              <div className="relative z-10 space-y-6">
                <div className="flex justify-center">
                  <div className="bg-brand-gold/20 p-4 rounded-full">
                    <Award size={48} className="text-brand-gold" />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-3xl font-serif leading-tight">
                    Você conseguiu, <br/>
                    <span className="text-brand-gold italic">sua estrela brilhou!</span>
                  </h3>
                  
                  <div className="h-px w-12 bg-brand-gold/30 mx-auto" />
                  
                  <p className="text-sm font-medium leading-relaxed opacity-90">
                    Parabéns por concluir esses 21 dias! Este é apenas o começo de uma transformação que ecoará por toda a sua vida.
                  </p>
                  
                  <p className="text-sm font-medium leading-relaxed opacity-90">
                    Começar com essa dedicação é o que separa quem apenas sonha de quem realmente vive a mudança. Você provou que é capaz!
                  </p>
                </div>

                <div className="bg-white/5 p-6 rounded-3xl border border-white/10 space-y-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                    Momento de Celebrar
                  </p>
                  <p className="text-xs leading-relaxed italic opacity-80">
                    "Vá ao nosso grupo e compartilhe seus resultados: tanto as mudanças físicas quanto as vitórias na sua mente e rotina. Sua jornada inspira o mundo!"
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-brand-gold text-white py-3 rounded-full font-black text-[10px] uppercase tracking-widest shadow-lg"
                  >
                    Postar meus resultados
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ) : view === 'check-in' ? (
            <motion.main 
              key="check-in-view"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-4"
            >
              <motion.div 
                key={currentDay}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-brand-bg"
              >
                <div className="text-center mb-8">
                  <div className="inline-block bg-brand-bg px-4 py-1 rounded-full text-[10px] font-bold text-brand-medium uppercase tracking-widest mb-2">
                    Check-in Diário - Dia {currentDay}
                  </div>
                  <h3 className="text-4xl font-serif text-brand-dark">{currentDayStats.percent}%</h3>
                  <p className="text-[11px] text-brand-medium font-medium mt-2 italic leading-relaxed px-4 opacity-80">
                    "{DAILY_QUOTES[(currentDay - 1) % DAILY_QUOTES.length]}"
                  </p>
                </div>

                <div className="space-y-4">
                  {PILLARS.map(pillar => {
                    const isChecked = progress[`day${currentDay}-${pillar.id}`];
                    const Icon = pillar.icon;
                    return (
                      <button
                        key={pillar.id}
                        id={`pillar-${pillar.id}`}
                        onClick={() => togglePillar(currentDay, pillar.id)}
                        className={cn(
                          "w-full flex items-center p-4 rounded-3xl border-2 transition-all group active:scale-95",
                          isChecked 
                            ? "bg-brand-bg/50 border-brand-gold/30 text-brand-dark" 
                            : "bg-brand-bg/20 border-transparent text-brand-dark/40"
                        )}
                      >
                        <div className={cn(
                          "p-3 rounded-2xl mr-4 transition-colors shadow-sm",
                          isChecked ? "bg-white text-brand-gold" : "bg-white text-brand-dark/10"
                        )}>
                          <Icon size={24} />
                        </div>
                        <div className="text-left">
                          <p className="font-bold text-sm">{pillar.label}</p>
                          <p className="text-[10px] opacity-60 mt-0.5">{pillar.desc}</p>
                        </div>
                        <div className="ml-auto">
                          {isChecked ? <CheckCircle2 size={24} className="text-brand-gold" /> : <Circle size={24} className="text-brand-dark/10" />}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Contextual Feedback */}
                <motion.div 
                  key={currentDayStats.percent}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="mt-8 p-6 bg-brand-bg/30 rounded-[2rem] border border-brand-bg text-center"
                >
                  <h4 className="text-sm font-serif text-brand-dark leading-tight mb-2">
                    {feedback.title}
                  </h4>
                  <p className="text-xs text-brand-medium font-medium opacity-80">
                    {feedback.body}
                  </p>
                </motion.div>
              </motion.div>

              {/* Hard Day Support */}
              <div className="min-h-[140px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {!showHardModal ? (
                    <motion.button 
                      key="hard-button"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={handleShowSupport}
                      className="w-full py-4 text-brand-dark/40 text-xs font-bold uppercase tracking-[0.2em] hover:text-brand-gold transition-colors"
                    >
                      Hoje está difícil? Clique aqui
                    </motion.button>
                  ) : (
                    <motion.div 
                      key="hard-card"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      className="bg-brand-dark text-brand-bg p-8 rounded-[2rem] text-center space-y-4 relative overflow-hidden shadow-2xl"
                    >
                      <div className="absolute top-0 left-0 w-full h-full opacity-10 flex items-center justify-center pointer-events-none">
                        <Heart size={120} fill="currentColor" />
                      </div>
                      <motion.h4 
                        key={`title-${supportIndex}`}
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-2xl font-serif italic"
                      >
                        {SUPPORT_MESSAGES[supportIndex].title}
                      </motion.h4>
                      <motion.p 
                        key={`body-${supportIndex}`}
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-sm font-medium opacity-80 leading-relaxed"
                      >
                        {SUPPORT_MESSAGES[supportIndex].body}
                      </motion.p>
                      <button 
                        onClick={() => setShowHardModal(false)}
                        className="relative z-10 bg-brand-gold text-white px-8 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest active:scale-95 transition-transform shadow-lg"
                      >
                        Continuar Firme
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.main>
          ) : (
            <motion.div
              key="calendar-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-brand-bg min-h-[500px]"
            >
              <div className="text-center mb-8">
                <h3 className="text-2xl font-serif text-brand-dark">Sua Jornada</h3>
                <p className="text-[10px] text-brand-medium font-bold uppercase tracking-[0.25em] mt-1 opacity-60">Stefani Moreira Nutricionista</p>
              </div>

              <div className="grid grid-cols-4 gap-3">
                {Array.from({ length: 21 }, (_, i) => i + 1).map(day => {
                  const { percent } = getDayStats(day);
                  return (
                    <button
                      key={day}
                      onClick={() => {
                        setCurrentDay(day);
                        setView('check-in');
                      }}
                      className={cn(
                        "aspect-square rounded-2xl flex flex-col items-center justify-center transition-all relative group overflow-hidden border-2",
                        percent === 100 
                          ? "bg-brand-dark border-brand-dark text-white shadow-md" 
                          : percent > 0 
                            ? "bg-brand-gold/10 border-brand-gold/30 text-brand-gold" 
                            : "bg-brand-bg/50 border-transparent text-brand-dark/20"
                      )}
                    >
                      <span className="text-xs font-black z-10">{day}</span>
                      
                      <div className="flex gap-0.5 mt-1 z-10">
                        {PILLARS.map(p => (
                          <div 
                            key={p.id} 
                            className={cn(
                              "w-1 h-1 rounded-full",
                              progress[`day${day}-${p.id}`] 
                                ? (percent === 100 ? "bg-white/40" : "bg-brand-gold") 
                                : "bg-brand-dark/5"
                            )} 
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 space-y-3 px-2">
                <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-widest text-brand-medium opacity-70">
                  <div className="w-3 h-3 rounded-full bg-brand-dark" />
                  <span>Meta Atingida</span>
                </div>
                <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-widest text-brand-medium opacity-70">
                  <div className="w-3 h-3 rounded-full bg-brand-gold/40" />
                  <span>Em Progresso</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="pt-8 text-center">
          <div className="flex justify-center gap-12 mb-6">
            <button 
              onClick={() => setView('check-in')}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                view === 'check-in' 
                  ? "bg-brand-dark text-white shadow-lg" 
                  : "bg-white text-brand-dark/30 hover:text-brand-dark"
              )}>
                <TrendingUp size={20} />
              </div>
              <span className={cn(
                "text-[9px] font-bold uppercase mt-2 tracking-widest transition-colors",
                view === 'check-in' ? "text-brand-dark" : "text-brand-dark/40"
              )}>Check-in</span>
            </button>
            <button 
              onClick={() => setView('calendar')}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                view === 'calendar' 
                  ? "bg-brand-dark text-white shadow-lg" 
                  : "bg-white text-brand-dark/30 hover:text-brand-dark"
              )}>
                <Calendar size={20} />
              </div>
              <span className={cn(
                "text-[9px] font-bold uppercase mt-2 tracking-widest transition-colors",
                view === 'calendar' ? "text-brand-dark" : "text-brand-dark/40"
              )}>Jornada</span>
            </button>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] text-brand-medium font-bold uppercase tracking-[0.25em] opacity-30">
              Sua constância é seu maior poder
            </p>
            <p className="text-[8px] text-brand-gold font-bold uppercase tracking-[0.1em] opacity-40">
              Nutrição que Transforma. Hábitos que Perduram.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
