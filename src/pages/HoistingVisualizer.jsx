import { useState, useCallback, useEffect, useRef } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { javascript } from '@codemirror/lang-javascript'
import { oneDark } from '@codemirror/theme-one-dark'
import {
    ArrowLeft, Code2, Play, Pause, SkipBack, SkipForward,
    RotateCcw, ChevronRight
} from 'lucide-react'
import hoistingExamples from '../data/hoistingExamples'
import MemoryPanel from '../components/MemoryPanel'
import ConsolePanel from '../components/ConsolePanel'
import ExplanationBox from '../components/ExplanationBox'
import PhaseIndicator from '../components/PhaseIndicator'
import { getHighlightExtension } from '../utils/codeHighlighter'

export default function HoistingVisualizer({ navigateTo }) {
    const [selectedExample, setSelectedExample] = useState(0)
    const [currentStep, setCurrentStep] = useState(0)
    const [isPlaying, setIsPlaying] = useState(false)
    const [speed, setSpeed] = useState(2000)
    const intervalRef = useRef(null)

    const example = hoistingExamples[selectedExample]
    const step = example.steps[currentStep]
    const totalSteps = example.steps.length

    // Auto-play logic
    useEffect(() => {
        if (isPlaying) {
            intervalRef.current = setInterval(() => {
                setCurrentStep(prev => {
                    if (prev >= totalSteps - 1) {
                        setIsPlaying(false)
                        return prev
                    }
                    return prev + 1
                })
            }, speed)
        }
        return () => clearInterval(intervalRef.current)
    }, [isPlaying, speed, totalSteps])

    const handleExampleChange = useCallback((index) => {
        setSelectedExample(index)
        setCurrentStep(0)
        setIsPlaying(false)
    }, [])

    const handlePlayPause = () => {
        if (currentStep >= totalSteps - 1) {
            setCurrentStep(0)
        }
        setIsPlaying(!isPlaying)
    }

    const handleStepForward = () => {
        setIsPlaying(false)
        setCurrentStep(prev => Math.min(prev + 1, totalSteps - 1))
    }

    const handleStepBack = () => {
        setIsPlaying(false)
        setCurrentStep(prev => Math.max(prev - 1, 0))
    }

    const handleReset = () => {
        setIsPlaying(false)
        setCurrentStep(0)
    }

    return (
        <div className="visualizer-page">
            {/* Header */}
            <div className="visualizer-header">
                <div className="visualizer-header-left">
                    <button className="back-btn" onClick={() => navigateTo('home')}>
                        <ArrowLeft size={14} />
                        Back
                    </button>
                    <h2>
                        <span style={{ fontSize: '1.3rem' }}>🔝</span>
                        Hoisting
                    </h2>
                </div>
            </div>

            {/* Example Tabs */}
            <div className="example-tabs">
                {hoistingExamples.map((ex, i) => (
                    <button
                        key={ex.id}
                        className={`example-tab ${i === selectedExample ? 'active' : ''}`}
                        onClick={() => handleExampleChange(i)}
                    >
                        {ex.title}
                    </button>
                ))}
            </div>

            {/* Main Content */}
            <div className="visualizer-content">
                {/* Left: Code Editor */}
                <div className="editor-panel">
                    <div className="panel-header">
                        <div className="panel-title">
                            <Code2 size={14} />
                            Code
                        </div>
                        <div className="panel-actions">
                            <button className="btn btn-sm btn-ghost" onClick={handleReset}>
                                <RotateCcw size={14} />
                                Reset
                            </button>
                        </div>
                    </div>

                    {/* Code highlight info */}
                    {step && (
                        <div className="code-highlight-info">
                            <span className="line-num">Line {step.highlightLine}</span>
                            <ChevronRight size={14} />
                            <span>{step.phaseLabel}</span>
                        </div>
                    )}

                    <div className="editor-wrapper">
                        <CodeMirror
                            value={example.code}
                            height="100%"
                            theme={oneDark}
                            extensions={[
                                javascript(),
                                ...(step?.highlightLine ? getHighlightExtension(step.highlightLine) : [])
                            ]}
                            editable={false}
                            basicSetup={{
                                lineNumbers: true,
                                highlightActiveLine: false,
                                foldGutter: false,
                            }}
                        />
                    </div>
                </div>

                {/* Right: Visualization */}
                <div className="viz-panel">
                    <div className="panel-header">
                        <div className="panel-title">
                            <Play size={14} />
                            Visualization
                        </div>
                        <div className="step-indicator">
                            Step {currentStep + 1} / {totalSteps}
                        </div>
                    </div>

                    <div className="viz-content">
                        {step && (
                            <>
                                <PhaseIndicator
                                    phase={step.phase}
                                    label={step.phaseLabel}
                                    description={step.phaseDesc}
                                />

                                <MemoryPanel
                                    memory={step.memory}
                                    stepIndex={currentStep}
                                />

                                <ConsolePanel
                                    lines={step.console}
                                    stepIndex={currentStep}
                                />

                                <ExplanationBox
                                    title={step.explanation.title}
                                    text={step.explanation.text}
                                    stepIndex={currentStep}
                                />
                            </>
                        )}
                    </div>

                    {/* Playback Controls */}
                    <div className="playback-controls">
                        <button
                            className="playback-btn"
                            onClick={handleReset}
                            title="Reset"
                        >
                            <RotateCcw size={16} />
                        </button>
                        <button
                            className="playback-btn"
                            onClick={handleStepBack}
                            disabled={currentStep === 0}
                            title="Previous Step"
                        >
                            <SkipBack size={16} />
                        </button>
                        <button
                            className="playback-btn play"
                            onClick={handlePlayPause}
                            title={isPlaying ? 'Pause' : 'Play'}
                        >
                            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                        </button>
                        <button
                            className="playback-btn"
                            onClick={handleStepForward}
                            disabled={currentStep === totalSteps - 1}
                            title="Next Step"
                        >
                            <SkipForward size={16} />
                        </button>

                        <div className="speed-control">
                            <label>Speed:</label>
                            <select
                                value={speed}
                                onChange={e => setSpeed(Number(e.target.value))}
                            >
                                <option value={3000}>Slow</option>
                                <option value={2000}>Normal</option>
                                <option value={1000}>Fast</option>
                                <option value={500}>Very Fast</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
