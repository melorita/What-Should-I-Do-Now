export default function ResultCard({ suggestion, onRetry, onReset }) {
    return (
        <div className="w-full max-w-2xl mx-auto p-8 mt-8 text-center bg-white/60 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/60 animate-pop-in">
            <h2 className="text-2xl font-bold text-gray-500 mb-4">You should...</h2>
            <div className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-8 leading-tight">
                {suggestion}
            </div>

            <div className="flex justify-center gap-4">
                <button
                    onClick={onRetry}
                    className="px-8 py-3 rounded-full bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-transform active:scale-95 shadow-lg"
                >
                    🔄 Suggest Another
                </button>
                <button
                    onClick={onReset}
                    className="px-8 py-3 rounded-full bg-white text-gray-900 font-semibold border border-gray-200 hover:bg-gray-50 transition-transform active:scale-95 shadow-md"
                >
                    🔙 Start Over
                </button>
            </div>
        </div>
    );
}
