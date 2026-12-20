'use client';

import React from 'react';
import { DemoFrame } from './DemoFrame';

const STEPS = ['Choose a scenario', 'Start the conversation', 'Respond', 'Review feedback', 'Practise again'];

const OBJECTION = 'Your proposal is above our current budget. Can you explain the additional value?';
const REPLY =
  'Let me walk through the scope and the support included, so we can compare the options clearly.';

export function ElevateFeedback() {
  return (
    <div className="feedback">
      <strong>Coaching feedback</strong>
      <p className="muted">
        You acknowledged the budget concern and offered a clear next step. Consider asking which cost
        component matters most to the buyer.
      </p>
      <div className="meter">
        <span>Clarity</span>
        <i style={{ '--v': '82%' } as React.CSSProperties} />
        <span>Strong</span>
      </div>
      <div className="meter">
        <span>Discovery</span>
        <i style={{ '--v': '48%' } as React.CSSProperties} />
        <span>Develop</span>
      </div>
    </div>
  );
}

export function ElevateDemo() {
  return (
    <DemoFrame
      label="Bien Elevate practice walkthrough"
      steps={STEPS}
      title="Bien Elevate · Practice session"
      note="Illustrative example. The scenario, dialogue and feedback are not customer data. Coaching supports learning and is not used to make hiring or employment decisions."
    >
      {(step) =>
        step === 0 ? (
          <div className="scenario-list">
            <div className="is-picked">
              <strong>Enterprise pricing discussion</strong>
              <p className="muted">Counterpart: procurement lead. Goal: explain value without discounting early.</p>
            </div>
            <div>
              <strong>Service recovery call</strong>
              <p className="muted">Counterpart: customer whose request was delayed.</p>
            </div>
            <div>
              <strong>Manager feedback conversation</strong>
              <p className="muted">Counterpart: team member who disagrees with a review.</p>
            </div>
          </div>
        ) : (
          <>
            <div className="bubble">
              <b>AI counterpart</b>
              {OBJECTION}
            </div>
            {step >= 2 && (
              <div className="bubble me">
                <b>Your response</b>
                {REPLY}
              </div>
            )}
            {step === 3 && <ElevateFeedback />}
            {step === 4 && (
              <>
                <div className="bubble">
                  <b>AI counterpart, second attempt</b>
                  We are comparing you with a lower quote. What would we lose by choosing it?
                </div>
                <p className="small" style={{ marginTop: 12 }}>
                  Focus for this attempt: ask which cost component matters most before explaining.
                </p>
              </>
            )}
          </>
        )
      }
    </DemoFrame>
  );
}
