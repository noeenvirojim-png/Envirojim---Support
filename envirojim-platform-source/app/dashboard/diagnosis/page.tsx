'use client'

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { DiagnosticNode } from '@/types/schema';
// In real app, we would import actions to fetch nodes
// import { getNextNode } from '@/app/lib/actions/diagnosis';

export default function VoiceDiagnosisPage() {
    const [isListening, setIsListening] = useState(false);
    const [currentNode, setCurrentNode] = useState<DiagnosticNode | null>({
        id: 'root',
        question_text: "Describe the issue or error code you are seeing.",
        is_leaf: false,
        options: []
    });
    const [transcript, setTranscript] = useState('');

    const toggleListening = () => {
        if (isListening) {
            setIsListening(false);
            // Simulate processing
            handleVoiceInput(transcript);
        } else {
            setIsListening(true);
            setTranscript("Simulation: User saying 'Error 2516'...");
        }
    };

    const handleVoiceInput = async (text: string) => {
        // Mock logic: If user says "2516", go to specific node
        if (text.includes("2516")) {
            setCurrentNode({
                id: 'node-2',
                question_text: "Error 2516 detected. Is the main conveyor light blinking Red or Yellow?",
                is_leaf: false,
                options: [
                    { label: "Red", next_node_id: "node-3a" },
                    { label: "Yellow", next_node_id: "node-3b" }
                ]
            });
        }
    };

    return (
        <div className="flex h-[80vh] flex-col items-center justify-center space-y-8 text-center">

            {/* Dynamic Question Bubble */}
            <div className="glass-card max-w-2xl rounded-2xl p-10 shadow-xl transition-all">
                <h2 className="text-3xl font-bold leading-tight text-slate-800 dark:text-slate-100">
                    {currentNode?.question_text}
                </h2>
            </div>

            {/* Voice Animation / Controls */}
            <div className="relative">
                <button
                    onClick={toggleListening}
                    className={`flex h-24 w-24 items-center justify-center rounded-full transition-all duration-300 ${isListening
                            ? 'animate-pulse bg-red-500 shadow-[0_0_40px_rgba(239,68,68,0.6)]'
                            : 'bg-brand-primary shadow-lg hover:scale-105'
                        }`}
                >
                    {isListening ? (
                        <span className="text-3xl">⬜</span> // Stop Icon
                    ) : (
                        <span className="text-3xl">🎙️</span> // Mic Icon
                    )}
                </button>
            </div>

            <div className="h-4 text-slate-500 dark:text-slate-400">
                {isListening && <p>{transcript}</p>}
                {!isListening && <p>Tap microphone to speak</p>}
            </div>

            {/* Manual Options Fallback */}
            <div className="flex gap-4">
                {currentNode?.options.map(opt => (
                    <Button key={opt.next_node_id} variant="outline">
                        {opt.label}
                    </Button>
                ))}
            </div>

        </div>
    );
}
