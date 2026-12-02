export const finderOptions = {
  background: ['cna', 'lpn', 'rn', 'student', 'other'],
  environment: ['home', 'person', 'either'],
  budget: ['none', 'low', 'medium', 'high'],
  time: ['short', 'part', 'steady', 'more'],
  goal: ['quick', 'flexible', 'business', 'scalable']
};

const allBackgrounds = finderOptions.background;
const nurses = ['lpn', 'rn'];
// Budget/time bands are conservative editorial screening rules, not market prices or universal job minimums.
export const hustleProfiles = [
  {id:'per-diem', name:'Per-diem nursing and CNA shifts', backgrounds:['cna', ...nurses], environments:['person'], budget:1, time:1, goals:{quick:12, flexible:7}, fit:'Uses an existing clinical or CNA qualification for assigned shifts.', startup:'Current credentials, onboarding, travel and suitable workwear; ask what the employer pays.', qualifications:'A current role-appropriate license or CNA registry status, employer checks and unit competency.', income:'Active hourly wages.', considerations:'Only accept a whole shift that fits your availability. Check cancellation terms, supervision and recovery time.'},
  {id:'private-duty', name:'Private-duty nursing', backgrounds:nurses, environments:['person'], budget:1, time:2, goals:{quick:9, flexible:8}, fit:'Builds on an existing nursing license in a recurring care assignment.', startup:'Agency onboarding, case-specific training, credentials and transport.', qualifications:'Current RN/LPN authorization, required supervision and case-specific competency; not a CNA or student nursing role.', income:'Active wages or agreed contract fees.', considerations:'Confirm case acuity, backup, liability coverage and recurring hours. Case matching and onboarding come before earnings.'},
  {id:'clinics', name:'Seasonal vaccination and screening clinics', backgrounds:nurses, environments:['person'], budget:1, time:1, goals:{quick:10, flexible:6}, fit:'Uses nursing qualifications for event-based in-person work.', startup:'Role-specific credentials, screening, training and event travel.', qualifications:'An appropriate RN/LPN license, local authorization and employer-approved competency for the assigned task.', income:'Active hourly or event pay.', considerations:'Vaccination authority and supervision vary. Include preparation and documentation time; seasonal openings are not guaranteed.'},
  {id:'cpr', name:'CPR and BLS instruction', backgrounds:allBackgrounds, environments:['person'], budget:3, time:1, instructor:true, goals:{flexible:12, business:12}, fit:'Uses the instructor authorization you confirmed for scheduled teaching.', startup:'Verify training-center alignment, course materials, equipment, venue and insurance costs before committing.', qualifications:'Current provider credentials and instructor authorization for the course, plus the relevant training-center requirements.', income:'Active teaching fees or wages, less class costs.', considerations:'Your confirmation is not independently verified. A nursing license alone does not authorize instruction; bookings and complete course costs still matter.'},
  {id:'tutoring', name:'Nursing student tutoring', backgrounds:['cna', ...nurses, 'student'], environments:['home','person'], budget:1, time:0, goals:{quick:8, flexible:11, business:6}, fit:'Can use demonstrated subject knowledge in short booked sessions.', startup:'A suitable teaching space or device, original lesson materials and any platform fees.', qualifications:'Documented knowledge of the exact subject and any school/platform approval. CNA/student work is limited to appropriate peer or prerequisite topics.', income:'Active session fees less costs and preparation time.', considerations:'Do not imply a license or clinical-instructor qualification you do not hold. Allow unpaid preparation and time to find students.'},
  {id:'virtual-assistance', name:'Healthcare virtual assistance', backgrounds:allBackgrounds, environments:['home'], budget:1, time:2, goals:{flexible:10, business:9}, fit:'Fits an ongoing home-based administrative service rather than extra bedside shifts.', startup:'A secure workspace, client-approved systems, reliable equipment and a written service agreement.', qualifications:'The requested administrative skills and privacy training; clinical duties require separate appropriate authorization.', income:'Active hourly, project or retainer fees.', considerations:'Clients may need regular daytime availability. Use approved access controls and any required privacy agreement before handling records.'},
  {id:'remote-support', name:'Remote healthcare support', backgrounds:allBackgrounds, environments:['home'], budget:1, time:2, goals:{flexible:9}, fit:'Prioritizes home-based support with a defined employer schedule.', startup:'Private workspace, internet and employer-specified equipment; verify who supplies it.', qualifications:'For this shortlist, nonclinical support only, subject to the employer\'s skills and location requirements. Clinical vacancies require their specified licenses.', income:'Active employee wages or contract pay.', considerations:'Remote does not mean choose-your-own hours. Hiring, scheduled training and available part-time shifts determine suitability.'},
  {id:'writing', name:'Freelance healthcare writing', backgrounds:allBackgrounds, environments:['home'], budget:0, time:1, goals:{flexible:10, business:8}, fit:'Turns writing and research skills into deadline-based home projects.', startup:'Use an existing device and internet for original samples; check any optional tools and client costs.', qualifications:'Demonstrable writing, sourcing and editing ability; represent your actual background and expertise honestly.', income:'Active commissioned project fees.', considerations:'A nursing title does not prove writing skill. Client acquisition, revisions and invoicing take time; keep patient details out.'},
  {id:'research', name:'Paid healthcare research surveys', backgrounds:['cna', ...nurses], environments:['home'], budget:0, time:0, goals:{flexible:5}, fit:'May fit short at-home gaps for a healthcare professional exploring research-panel applications.', startup:'Use an existing device; do not pay for promised study access.', qualifications:'Current healthcare work and panel verification, country and study criteria. M3 welcomes healthcare-professional applications beyond RNs; Sermo\'s linked nurse guidance is RN-specific.', income:'Occasional study honoraria, not regular wages.', considerations:'Membership is not acceptance into a paid study. LPN/CNA suggestions use M3\'s broad healthcare-professional membership policy, not confirmation of a particular study. Invitations may never arrive; this is not dependable quick income.'},
  {id:'delivery', name:'Delivery services', backgrounds:allBackgrounds, environments:['person'], budget:1, time:0, goals:{quick:7, flexible:8}, fit:'Offers local, active work in smaller available time blocks.', startup:'Suitable transport, phone/data, operating money, permitted supplies and appropriate delivery insurance.', qualifications:'Platform-specific age, documentation, transport and screening requirements; no nursing license needed.', income:'Active gig pay and tips minus operating costs.', considerations:'Count unpaid waiting, travel, insurance and vehicle wear. Platform approval, local demand and payout rules affect first earnings.'},
  {id:'reselling', name:'Online reselling', backgrounds:allBackgrounds, environments:['home','person'], budget:1, time:0, goals:{quick:6, flexible:7, business:7}, fit:'Can start with owned items and fit listing work around smaller time blocks.', startup:'Permitted owned items, packing and a plan for shipping, fees, returns and payouts.', qualifications:'An eligible seller/payment account and compliance with marketplace and local rules.', income:'Variable net sale proceeds; not automatically repeatable profit.', considerations:'For home-only work, confirm carrier pickup or another workable dispatch arrangement. Do not buy inventory or count unsold listings as income.'},
  {id:'digital-products', name:'Digital product creation', backgrounds:allBackgrounds, environments:['home'], budget:0, time:1, goals:{business:11, scalable:12}, fit:'Builds an original file that could be sold repeatedly rather than paid only by the hour.', startup:'Draft with existing tools and your own rights-cleared assets; check selling/payment fees before choosing a channel.', qualifications:'Original content, usable design and the right to sell every included asset; no general nursing license requirement.', income:'Potential repeat product sales, less costs.', considerations:'A no-budget starting point means creating and testing, not a free storefront guarantee. Demand, sales and profit can be zero.'},
  {id:'kdp', name:'Amazon KDP publishing', backgrounds:allBackgrounds, environments:['home'], budget:1, time:2, goals:{business:9, scalable:11}, fit:'Supports a longer publishing project with potential royalties from repeated sales.', startup:'Original manuscript, editing, formatting and cover work; budget for any needed help or proofs.', qualifications:'An eligible publishing account and content rights; clinical education needs appropriate accuracy review.', income:'Sales-based royalties less applicable costs.', considerations:'Publishing is not an immediate-income route. Check printing costs, review and payout rules; a listing does not guarantee a sale.'},
  {id:'affiliate-marketing', name:'Affiliate marketing', backgrounds:allBackgrounds, environments:['home'], budget:0, time:1, goals:{business:7, scalable:9}, fit:'Builds audience-focused recommendations with potential commission income.', startup:'An existing permitted publishing channel, useful original content and time to research suitable programs.', qualifications:'Actual network/advertiser approval, permitted promotion methods and clear disclosures before using affiliate links.', income:'Variable commissions on qualifying actions.', considerations:'No approval or earnings are implied. This is a content-building route first; traffic, attribution rules and payout terms affect revenue.'},
  {id:'content-creation', name:'Blogging and content creation', backgrounds:allBackgrounds, environments:['home'], budget:0, time:1, goals:{business:10, scalable:10}, fit:'Builds a long-term original publication or channel rather than relying on extra shifts.', startup:'Start on an existing device/channel; review hosting or production costs before upgrading.', qualifications:'Original writing or production skills, honest credentials and platform compliance; safeguard private information.', income:'Uncertain advertising, sponsorship, product or membership revenue.', considerations:'Allow for months without income, or no income at all. Audience growth and monetization eligibility require ongoing work.'}
];

const budgetRanks = {none:0, low:1, medium:2, high:3};
// Only these routes can start with existing/provided resources and no new equipment purchase.
const existingResourceRoutes = new Set(['cpr','tutoring','virtual-assistance','remote-support','kdp']);
const timeRanks = {short:0, part:1, steady:2, more:3};
const goalReasons = {
  quick:'Your goal favors applications, bookings or existing-item sales over building an audience; first earnings are still uncertain.',
  flexible:'Your goal favors active supplemental work; confirm actual booking or shift availability.',
  business:'Your goal favors developing customers, services or an original business over a wage-only role.',
  scalable:'Your goal favors potentially repeatable sales or audience revenue, not guaranteed or passive income.'
};

export function findSideHustles(choices) {
  if (!choices || Object.entries(finderOptions).some(([key, values]) => !values.includes(choices[key]))) return [];
  return hustleProfiles.filter(profile =>
    profile.backgrounds.includes(choices.background) &&
    (choices.environment === 'either' || profile.environments.includes(choices.environment)) &&
    (choices.equipment === true && existingResourceRoutes.has(profile.id) ? 0 : profile.budget) <= budgetRanks[choices.budget] &&
    profile.time <= timeRanks[choices.time] &&
    Object.hasOwn(profile.goals, choices.goal) &&
    (!profile.instructor || choices.instructor === true)
  ).map((profile, index) => {
    const clinicalBonus = ['per-diem','private-duty','clinics'].includes(profile.id) ? 2 : 0;
    const subjectBonus = profile.id === 'tutoring' && choices.background !== 'other' ? 1 : 0;
    return {profile, score:profile.goals[choices.goal] + clinicalBonus + subjectBonus, order:index};
  }).sort((a,b)=>b.score-a.score || a.order-b.order).slice(0,3).map(({profile})=>{
    const environment = choices.environment === 'home' ? 'You prefer home-based work.' : choices.environment === 'person' ? 'You prefer in-person work.' : 'You are open to either work setting.';
    let qualifications = profile.qualifications;
    if (profile.id === 'per-diem' && choices.background === 'cna') qualifications = 'Current CNA registry/certification status and employer competency checks for CNA assignments only, not licensed nursing duties.';
    if (profile.id === 'tutoring' && ['cna','student'].includes(choices.background)) qualifications = 'Peer or prerequisite tutoring in subjects you can demonstrate, with any required school/platform approval. Do not offer licensed nursing instruction.';
    const existingResources = choices.equipment === true && existingResourceRoutes.has(profile.id);
    const startup = existingResources ? `${profile.startup} This match assumes the resources you confirmed are already available; verify remaining fees and costs before proceeding.` : profile.startup;
    return {...profile, startup, qualifications, minimumBudget:existingResources ? 0 : profile.budget, why:`${profile.fit} ${environment}`};
  });
}

function initializeFinder(root) {
  const form = root.querySelector('form');
  const results = root.querySelector('[data-finder-results]');
  const status = root.querySelector('[data-finder-status]');
  const alternative = root.querySelector('[data-finder-alternative]');
  const announcement = root.querySelector('[data-finder-announcement]');
  let announcementTimer;
  const element = (tag, text) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  };

  function render() {
    clearTimeout(announcementTimer);
    announcement.textContent = '';
    const choices = Object.fromEntries(Object.keys(finderOptions).map(key=>[key,form.elements.namedItem(key).value]));
    choices.instructor = form.elements.namedItem('instructor').checked;
    choices.equipment = form.elements.namedItem('equipment').checked;
    const complete = Object.values(choices).filter(value=>value==='').length === 0;
    const matches = findSideHustles(choices);
    results.replaceChildren();
    alternative.hidden = !complete || matches.length > 0;
    status.textContent = !complete ? 'Complete all five selections for a shortlist.' : matches.length ? `${matches.length} ${matches.length === 1 ? 'route' : 'routes'} to explore. ${goalReasons[choices.goal]}` : 'No close matches for this combination.';
    for (const match of matches) {
      const item = element('li');
      item.dataset.hustle = match.id;
      item.append(element('h4', match.name), element('p', match.why));
      const details = element('details');
      const summary = element('summary', 'Requirements & considerations');
      const context = element('span', ` for ${match.name}`);
      context.className = 'sh-sr-only';
      summary.append(context);
      details.append(summary);
      const facts = element('dl');
      for (const [label, text] of [['Startup planning',match.startup],['Required qualifications',match.qualifications],['Income type',match.income],['Important considerations',match.considerations]]) {
        const row = element('div'); row.append(element('dt',label),element('dd',text)); facts.append(row);
      }
      details.append(facts);
      const link = element('a',`Read about ${match.name}`); link.href = '#'+match.id;
      item.append(details,link); results.append(item);
    }
    announcementTimer = setTimeout(()=>{
      announcement.textContent = complete ? `${status.textContent} ${matches.map(match=>match.name).join('; ')}` : status.textContent;
    },300);
  }

  form.addEventListener('change',render);
  form.addEventListener('submit',event=>event.preventDefault());
  form.addEventListener('reset',()=>requestAnimationFrame(render));
  root.querySelector('[data-finder-ui]').hidden = false;
  render();
}

if (typeof document !== 'undefined') {
  for (const root of document.querySelectorAll('[data-side-hustle-finder]')) initializeFinder(root);
}
