'use client'
import {useState} from "react";

const steps = [
    ["Welcome to SeniorSearch!", "We help you find services for older adults. Here is a quick look at how it works."],
    ["Ask a question", "Type what you need help with in the search box, then press the RETURN key on your keyboard."],
    ["Look at your results", "We'll show you up to 6 services that fit your question, and how each one can help you."],
    ["Not sure what to ask?", "Click one of the popular services, or click \"Browse by category\" to see everything."],
]

export default function Tutorial() {
    const [isOpen, setIsOpen] = useState(() => !localStorage.getItem("tutorialSeen"))
    const [step, setStep] = useState(0)

    function close() {
        localStorage.setItem("tutorialSeen", "true")
        setIsOpen(false)
    }

    function next() {
        if (step < steps.length - 1) {
            setStep(step + 1);
        }
        else {
            close()
        }
    }

    return(
        <>
            {isOpen &&
                <div className="tutorial-background">
                    <div className="tutorial" role="dialog" aria-modal="true" aria-label="Tutorial">
                        <h2>{steps[step][0]}</h2>
                        <p>{steps[step][1]}</p>
                        <p className="tutorial-step">Step {step + 1} of {steps.length}</p>
                        <div className="tutorial-buttons">
                            {step < steps.length - 1 && <button className="browse-button" onClick={close}>Skip</button>}
                            {step > 0 && <button className="browse-button" onClick={() => setStep(step - 1)}>Back</button>}
                            <button className="browse-button" autoFocus onClick={next}>
                                {step < steps.length - 1 ? "Next" : "Get started"}
                            </button>
                        </div>
                    </div>
                </div>}
        </>
    )
}
