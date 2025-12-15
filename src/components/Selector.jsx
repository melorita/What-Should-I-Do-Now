function OptionGroup({ label, options, selected, onSelect }) {
    return (
        <div className="flex flex-col gap-3">
            <h3 className="text-xl font-semibold text-gray-700">{label}</h3>
            <div className="flex flex-wrap gap-3">
                {options.map((option) => (
                    <button
                        key={option.value}
                        onClick={() => onSelect(option.value)}
                        className={`
              px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 shadow-sm
              ${selected === option.value
                                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105"
                                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
                            }
            `}
                    >
                        {option.label}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default function Selector({ energy, setEnergy, mood, setMood, time, setTime }) {
    return (
        <div className="w-full max-w-3xl mx-auto p-6 bg-white/40 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 flex flex-col gap-8 animate-fade-in-up">
            <OptionGroup
                label="⚡ Energy Level"
                selected={energy}
                onSelect={setEnergy}
                options={[
                    { value: "low", label: "Low 🔋" },
                    { value: "medium", label: "Medium ⚡" },
                    { value: "high", label: "High 🚀" },
                ]}
            />

            <OptionGroup
                label="🎭 Mood"
                selected={mood}
                onSelect={setMood}
                options={[
                    { value: "bored", label: "Bored 😞" },
                    { value: "neutral", label: "Neutral 😐" },
                    { value: "motivated", label: "Motivated 😊" },
                ]}
            />

            <OptionGroup
                label="⏰ Time Available"
                selected={time}
                onSelect={setTime}
                options={[
                    { value: "5-15", label: "5-15 min" },
                    { value: "15-30", label: "15-30 min" },
                    { value: "30-60", label: "30-60 min" },
                ]}
            />
        </div>
    );
}
