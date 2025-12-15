import { useState } from 'react';
import Header from './components/Header';
import Selector from './components/Selector';
import ResultCard from './components/ResultCard';
import { activities } from './data/activities';

function App() {
  const [energy, setEnergy] = useState('');
  const [mood, setMood] = useState('');
  const [time, setTime] = useState('');
  const [suggestion, setSuggestion] = useState(null);

  const handleGetSuggestion = () => {
    // Filter activities
    const matches = activities.filter(act =>
      act.energy === energy &&
      act.mood === mood &&
      act.time === time
    );

    if (matches.length > 0) {
      let pool = matches;

      // If we are retrying (suggestion exists) and have multiple options, 
      // exclude the current one to ensure variety
      if (suggestion && matches.length > 1) {
        pool = matches.filter(m => m.suggestion !== suggestion);
      }

      const random = pool[Math.floor(Math.random() * pool.length)];
      setSuggestion(random.suggestion);
    } else {
      setSuggestion("Take a deep breath and just relax for 5 minutes. (No exact match found, but that's okay!)");
    }
  };

  const handleReset = () => {
    setEnergy('');
    setMood('');
    setTime('');
    setSuggestion(null);
  }

  const handleRetry = () => {
    handleGetSuggestion();
  }

  const canSuggest = energy && mood && time;

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-screen">
      <Header />

      {!suggestion ? (
        <>
          <Selector
            energy={energy} setEnergy={setEnergy}
            mood={mood} setMood={setMood}
            time={time} setTime={setTime}
          />
          <div className="mt-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <button
              onClick={handleGetSuggestion}
              disabled={!canSuggest}
              className={`
                px-10 py-4 rounded-full font-bold text-lg shadow-xl transition-all duration-300 transform
                ${canSuggest
                  ? 'bg-gray-900 text-white hover:scale-105 hover:bg-black cursor-pointer'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50'}
              `}
            >
              Find Activity 🔮
            </button>
          </div>
        </>
      ) : (
        <ResultCard
          suggestion={suggestion}
          onRetry={handleRetry}
          onReset={handleReset}
        />
      )}
    </div>
  );
}

export default App;
