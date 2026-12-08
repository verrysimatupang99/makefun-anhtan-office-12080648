export type Candidate = {
  id: string;
  text: string;
  office: number;
  twist: number;
  freshness: number;
  compression: number;
  voice: number;
  note: string;
};

export const candidates: Candidate[] = [
  {
    id: "resignation-timeline",
    text: "When I resigned, my manager asked what it would take to keep me. I said, 'Six months ago.' They called the timeline ambitious.",
    office: 10,
    twist: 9.2,
    freshness: 9.3,
    compression: 8.2,
    voice: 9,
    note: "A retention conversation with concrete stakes; the sharpened turn puts impossible time back into project language."
  },
  {
    id: "role-creep-chairs",
    text: "I was hired as a copywriter. By Friday I was IT, payroll, and keeper of the spare chairs. My review said I lacked focus.",
    office: 10,
    twist: 9,
    freshness: 9.5,
    compression: 8.9,
    voice: 9.5,
    note: "Specific job-creep micro-story; the named craft, rapid expansion, spare chairs, and impersonal review language make the contradiction land."
  },
  {
    id: "payroll-after-quit",
    text: "After I quit, payroll kept paying me for six weeks. It was the fastest they ever approved a bonus.",
    office: 10,
    twist: 8.5,
    freshness: 8.8,
    compression: 9,
    voice: 9,
    note: "A payroll error recontextualized as the company's only fast compensation decision."
  },
  {
    id: "question-working-group",
    text: "The question I asked in March now has a working group, a charter, and no answer.",
    office: 9.6,
    twist: 9,
    freshness: 9,
    compression: 9.8,
    voice: 8.7,
    note: "Compressed bureaucracy story using escalation artifacts and a final negation."
  },
  {
    id: "hallway-decision",
    text: "The meeting ended at 10:30 with no decision. At 10:31, three directors who had skipped it made one in the hallway.",
    office: 10,
    twist: 9.3,
    freshness: 9.3,
    compression: 9.4,
    voice: 9.3,
    note: "A quantified meeting scene where the official process and the real power structure diverge by one minute."
  },
  {
    id: "onboarding-buddy",
    text: "Onboarding gave me a laptop, a login that didn't work, and a buddy who had been laid off the week before.",
    office: 9.9,
    twist: 8.9,
    freshness: 9.2,
    compression: 9,
    voice: 9.3,
    note: "A deadpan onboarding triplet whose third concrete detail turns the scene darkly comic."
  },
  {
    id: "trust-exercise",
    text: "The trust exercise went well: I fell, and three managers aligned on whose fault it was.",
    office: 9.2,
    twist: 8.3,
    freshness: 8.7,
    compression: 9.5,
    voice: 8.8,
    note: "Physical team-building scene converted into management behavior."
  },
  {
    id: "coffee-action-items",
    text: "I left the meeting for a five-minute coffee run. I came back with four action items and no memory of volunteering.",
    office: 10,
    twist: 9.4,
    freshness: 9.4,
    compression: 9.4,
    voice: 9.6,
    note: "A first-person coffee-run micro-story with exact numbers, explicit meeting context, and an involuntary-volunteering turn."
  }
];
