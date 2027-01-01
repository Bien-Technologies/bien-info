// Each workshop pairs a prompt with a decision, a sample response and a changed constraint.
export const teamCases = [
  {
    slug: 'sales-discovery', title: 'Sales discovery roleplay for budget objections',
    heading: '“Can you just send me the price?”', role: 'Procurement lead',
    brief: 'The buyer has ten minutes and wants a figure for a planning meeting. Your goal is to uncover what the figure must cover without making the buyer sit through a pitch.',
    options: ['Offer a discount for signing this month.', 'Ask what the buyer needs to take into the meeting.'],
    feedback: ['A discount assumes the size of the deal is the problem. The buyer may simply need a figure that finance can put against this quarter.', 'This gives the buyer a reason to share the approval process. Follow up with a specific question about timing.'],
    answer: 'I can send a breakdown today. Does finance need the full annual cost or what you’ll pay before the end of this quarter?',
    turn: 'We have a fixed amount left this quarter. The rest becomes available in April.',
    close: 'I’ll separate the initial payment from the annual total and flag which dates need confirmation. Who should review that with you?',
    review: 'Listen for when the salesperson learns why the buyer asked for a price. Did they confirm the deadline and the person who will review the figures?',
    retry: 'The buyer now has a strict annual ceiling. Ask which part of the rollout must stay in scope before discussing a smaller proposal.',
    visual: ['Annual budget', 'Initial payment', 'Approval date'], focus: 1,
  },
  {
    slug: 'customer-support', title: 'Customer support roleplay for repeat complaints',
    heading: '“This is my third call. Do I have to start again?”', role: 'Customer',
    brief: 'A customer still cannot download an invoice. Two resets have already failed. A colleague has the case history, but nobody has agreed who will follow up.',
    options: ['Summarise the previous attempts and check what changed.', 'Offer to walk through another reset immediately.'],
    feedback: ['A short recap saves the customer from repeating the story. Check what happened after the second attempt before you decide where to send the case.', 'A third reset needs a reason. Read the previous notes and ask what the customer saw after signing back in.'],
    answer: 'I can see we reset access twice. You could sign in afterwards, but the invoice still wouldn’t open. Is that what you’re seeing today?',
    turn: 'Yes. I need it before our accounts team closes at four.',
    close: 'I’ll send the details to billing now and update you by three, even if we’re still investigating. Can I use the address on this case?',
    review: 'Check whether the adviser described the unresolved task accurately. A useful follow-up names the owner, the channel and a time the adviser can meet.',
    retry: 'The customer says a colleague already promised a callback yesterday. Acknowledge the missed commitment and agree how to escalate if the next update is late.',
    visual: ['Access reset', 'Issue repeated', 'Follow-up due'], focus: 2,
  },
  {
    slug: 'onboarding', title: 'Employee onboarding roleplay for approval requests',
    heading: '“The last person approved it straight away.”', role: 'Account contact',
    brief: 'A new colleague receives a request to waive a renewal fee. Practise explaining how to request an exception when approval rests with the account lead.',
    options: ['Confirm the waiver and ask the lead afterwards.', 'Explain who can approve it and offer to prepare the request.'],
    feedback: ['A promise creates a commitment that the new colleague cannot honour. Separate the request from the decision before discussing timing.', 'The customer now knows who decides. Capture the previous agreement and find out when a response is needed.'],
    answer: 'I can submit a waiver request today. The account lead decides whether it can be approved. Do you have the reference from your last renewal?',
    turn: 'I have the email but no reference, and our purchase order is due at noon.',
    close: 'Please forward that email through our usual account channel. I’ll include the deadline and check back with you before noon, even if the decision is pending.',
    review: 'Ask the new colleague to name the decision owner and read back the promise they made. A promise to provide an update is different from promising approval.',
    retry: 'The account lead is away. Find the authorised backup in the team procedure and tell the customer which part of the request is still open.',
    visual: ['Request received', 'Lead review', 'Decision pending'], focus: 1,
  },
  {
    slug: 'manager-feedback', title: 'Manager feedback roleplay for a disputed review',
    heading: '“You’re judging me on a deadline I didn’t set.”', role: 'Team member',
    brief: 'A handover arrived after the agreed date. The manager’s notes say the delay went unreported. The employee says the project owner knew about it earlier.',
    options: ['Ask to see the earlier update and review the timeline together.', 'Repeat the rating and move to the development plan.'],
    feedback: ['Checking the record gives both people a chance to correct the account. Keep the delivery date and the communication question separate.', 'The disagreement is about evidence. A development plan based on a disputed fact is unlikely to resolve it.'],
    answer: 'I recorded the handover on Friday and expected it on Wednesday. What changed, and where did you flag the risk?',
    turn: 'I sent the project owner a message on Tuesday. We agreed to wait for the revised figures.',
    close: 'Let’s check that message together. I’ll correct my notes if I missed the agreement. For the next handover, where should we record a date change so the whole team sees it?',
    review: 'Look for a specific observation, an invitation to correct it and an agreement about the next handover. Did the manager change their account when new evidence appeared?',
    retry: 'The original date was never written down. Agree on how to confirm deadlines in future and identify which parts of this review remain uncertain.',
    visual: ['Expected date', 'Earlier update', 'Revised record'], focus: 2,
  },
];

export const industries: Record<string, {
  title: string; brief: string; role: string; speakers?: Record<string, string>;
  rounds: [id: string, prompt: string, response: string, variation: string][];
}> = {
  bfsi: {
    title: 'Banking roleplay exercises for customer conversations', role: 'Customer', speakers: { 'rate-comparison': 'Borrower', disclosure: 'Borrower' },
    brief: 'Use fictional customers, loan summaries and sample statements. Practise checking the facts, explaining options and following your procedures.',
    rounds: [
      ['rate-comparison', 'Both rates look the same. Why is this payment higher?', 'Let’s put the amount borrowed, the term and the payment dates side by side. Which figure were you expecting to match?', 'Keep the term fixed and change the amount borrowed. Can the adviser explain the difference without guessing about fees?'],
      ['fee-explanation', 'You charged me twice on Friday.', 'Which two entries are you looking at? Let’s check their descriptions and references before I tell you how we can query them.', 'One entry has a different reference. Ask what needs verification before calling it a duplicate.'],
      ['collections-call', 'My salary date moved. I can’t pay on the usual day.', 'Thank you for letting me know. What changed about the timing? I can check which options are available for review.', 'The caller cannot give a date. Listen for an acknowledgement and a clear next contact, without a promise to change the agreement.'],
      ['disclosure', 'Where do I sign? I have a minute.', 'Before we continue, let’s check the payment dates and the conditions for early repayment. Which part would you like me to go over?', 'The borrower thinks all early repayments are free. Have the adviser locate the relevant term and check understanding again.'],
      ['investment-risk', 'So my money is safe, isn’t it?', 'Let’s check which parts of this example can change in value. A fall in value could mean getting back less than you put in. How would you describe that risk in your own words?', 'The customer confuses past performance with a guarantee. Explain the difference without recommending a product.'],
      ['fraud', 'Your bank told me to move my money today.', 'Let’s pause. How did they contact you, and what did they ask you to do? I’ll follow our fraud procedure and bring in the appropriate team.', 'The customer says another caller is waiting. Acknowledge the pressure and follow the fraud escalation procedure.'],
      ['extra-support', 'I’ve lost my job and I don’t know what to do.', 'I’m sorry you’re dealing with that. Would a slower pace or a written summary help? With your permission, I can bring in our support team and explain what you’ve told me.', 'The customer asks for a break. Agree how to resume and what information the support team should receive.'],
      ['complaints', 'This is the third time I’ve explained this.', 'I’m sorry you’ve had to repeat yourself. I’ll review the notes and read back what I’ve recorded. Can we check for gaps before I explain who will respond and when?', 'The notes omit a previous call. Correct the record with the customer and agree the next update without promising an outcome.'],
    ],
  },
  insurance: {
    title: 'Insurance roleplay scripts for claims and renewals', role: 'Caller',
    brief: 'Practise explaining a missing document, a disputed decision and a renewal quote. Help a caller check how to add a family member to an insurance policy.',
    rounds: [
      ['supporting-documents', 'I sent the receipt. What else are you waiting for?', 'Let’s check what has been logged against the claim. I’ll identify the exact item still listed as missing and how to send it.', 'The caller has a submission reference. Check the record before requesting a second copy.'],
      ['policy-exclusion', 'Are you saying this will never be covered?', 'Let’s read the wording and dates together. I want to check whether the decision refers to a waiting period or an exclusion.', 'The caller disputes the start date. Explain how to request a review without predicting its outcome.'],
      ['renewal', 'I haven’t made a claim. Why has my premium changed?', 'May we compare the two renewal summaries, starting with the cover and selected options? I’ll flag any difference I cannot explain from them.', 'The cover is identical. Ask the adviser to identify where to obtain the pricing explanation.'],
      ['policy-update', 'How do I add a family member to my policy?', 'Let’s check your policy. Then I can explain which details we need and how to request the change.', 'The caller wants to know when cover will start. Check the effective date before confirming it.'],
    ],
  },
  automobile: {
    title: 'Car dealership roleplay scripts for sales and service', role: 'Vehicle owner', speakers: { 'vehicle-comparison': 'Car buyer', 'trade-in': 'Car buyer', 'price-objection': 'Car buyer' },
    brief: 'Give the adviser two mock quotes. Ask the buyer to change one priority halfway through the discussion and check whether the recommendation changes with it.',
    rounds: [
      ['vehicle-comparison', 'Would the electric version suit us better?', 'What does a typical week of driving look like, and where could you charge between trips?', 'The family travels out of town most weekends. Revisit the recommendation using their longest regular route.'],
      ['trade-in', 'Another dealer offered more for my car.', 'Can we compare the written offers? I’d like to separate the vehicle valuation from any discount on the new car.', 'The other offer depends on financing. Identify what can be compared directly and what still needs confirmation.'],
      ['service-estimate', 'Which of these items can I leave out today?', 'Let’s ask the technician to walk through the inspection findings and distinguish the recommended work from optional extras.', 'The customer has a spending limit. Ask the adviser to confirm the revised scope and obtain permission before any work begins.'],
      ['price-objection', 'Match that price and I’ll book today.', 'I can check whether the specifications and delivery terms match, then take the difference to the sales lead for a decision.', 'The other quote omits an accessory. Explain its effect on the total before escalating the discount request.'],
    ],
  },
  education: {
    title: 'Graduate job interviews and admissions roleplay', role: 'Interviewer', speakers: { presentation: 'Reviewer', admissions: 'Parent', 'faculty-meeting': 'Parent' },
    brief: 'Start with a project the student actually knows. Practise explaining project decisions, then explore how staff answer parents’ questions.',
    rounds: [
      ['placement-interview', 'You keep saying “we”. Which decision was yours?', 'I chose how to test the prototype. I ran the same task with both designs and shared the error notes with the team.', 'Ask what the team changed as a result. Listen for a clear distinction between the student’s own work and the group decision.'],
      ['presentation', 'Would that result hold with a larger sample?', 'Our sample covers students who just joined the course. I’d repeat the task with other year groups before drawing a wider conclusion.', 'The reviewer asks for a cheaper test. Ask which assumption the smaller study would check.'],
      ['admissions', 'Does this fee guarantee a placement?', 'I can walk you through the fee schedule and explain the placement support included. Which job roles is the student considering?', 'The parent asks for a salary promise. Distinguish documented past outcomes from an individual prediction.'],
      ['faculty-meeting', 'How did you decide my child needs more practice?', 'Let’s look at two pieces of work against the same criteria. We can agree on one skill to practise and when to review it together.', 'The parent brings a stronger recent example. Reassess the conclusion using the same criteria.'],
    ],
  },
  aviation: {
    title: 'Airline customer service roleplay for flight disruptions', role: 'Passenger', speakers: { handoff: 'Duty manager' },
    brief: 'Give the gate team a fictional departure board and a time for the next briefing. Change one detail and listen for how the team corrects earlier information.',
    rounds: [
      ['delay', 'Will this flight leave by six?', 'We haven’t received a confirmed departure time. The next update is due at the gate at five. Are you travelling on a connection?', 'The briefing is delayed. Practise giving an update at the promised time even when there is no new departure estimate.'],
      ['rebooking', 'Which route will get me there soonest?', 'Let’s compare scheduled arrival times, transfer windows and confirmed seats before you choose.', 'The earlier arrival is on standby. Ask the adviser to make the difference between availability and a confirmed seat clear.'],
      ['escalation', 'This is the second desk I’ve been sent to about my bag.', 'I’m sorry you’ve had to repeat this. May I check the reference and see which team has the last recorded update?', 'The reference is missing. Explain the next tracing step and where the passenger will receive an update.'],
      ['handoff', 'What have you already offered the passenger?', 'The passenger needs to arrive tonight. We checked two routes. One is full and the other is awaiting seat confirmation. Can you take ownership of that check?', 'The duty manager changes shift. Have the next owner repeat the open task and the time promised to the passenger.'],
    ],
  },
};

export function scenarioPath(parent: string, i: number) {
  return parent === 'enterprise-teams'
    ? '/roleplays/' + teamCases[i].slug + '/'
    : '/roleplays/' + parent + '/#' + industries[parent].rounds[i][0];
}
