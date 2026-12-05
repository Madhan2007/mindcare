export type ResourceCategoryId = 'articles' | 'self-care-tips' | 'activities' | 'guides';

export interface ResourceCategory {
  id: ResourceCategoryId;
  label: string;
  description: string;
}

export interface ResourceSection {
  heading?: string;
  paragraphs?: ReadonlyArray<string>;
  bullets?: ReadonlyArray<string>;
}

export interface Resource {
  slug: string;
  title: string;
  category: ResourceCategoryId;
  summary: string;
  intro: string;
  readingMinutes: number;
  tone: 'sage' | 'sand' | 'forest' | 'cream';
  sections: ReadonlyArray<ResourceSection>;
}

export const resourceCategories: ReadonlyArray<ResourceCategory> = [
  {
    id: 'articles',
    label: 'Articles',
    description: 'Short reads about everyday emotions, stress and self-understanding.',
  },
  {
    id: 'self-care-tips',
    label: 'Self-care tips',
    description: 'Small, practical ideas you can try without adding pressure to your day.',
  },
  {
    id: 'activities',
    label: 'Activities',
    description: 'Gentle exercises for reflection, grounding and noticing what you need.',
  },
  {
    id: 'guides',
    label: 'Guides & worksheets',
    description: 'Simple prompts and printable-style worksheets for your own reflection.',
  },
];

export const resources: ReadonlyArray<Resource> = [
  {
    slug: 'understanding-everyday-emotions',
    title: 'Understanding everyday emotions',
    category: 'articles',
    summary:
      'A gentle introduction to noticing what you feel, without judging the feeling or rushing to fix it.',
    intro:
      'Emotions are not problems to solve. They are information, weather and part of being human. This short read offers a simple way to notice an emotion without turning it into a verdict about yourself.',
    readingMinutes: 5,
    tone: 'sage',
    sections: [
      {
        heading: 'Start with noticing',
        paragraphs: [
          'Try completing a simple sentence: “Right now, I notice…” You might notice tightness in your shoulders, a heavy feeling in your chest, or a thought that keeps returning. Naming what is present can make it feel slightly more manageable.',
          'You do not need to decide whether the feeling is reasonable. Noticing is enough for now.',
        ],
      },
      {
        heading: 'Feelings often carry a need',
        paragraphs: [
          'Sadness may sit alongside a need for rest or connection. Anger may point to a boundary that matters. Worry may be trying to protect you from something uncertain. You do not have to agree with every thought to listen to the need underneath it.',
        ],
      },
      {
        heading: 'A small pause',
        bullets: [
          'Take one slow breath and name the feeling in one or two words.',
          'Ask: “What might this feeling be asking for?”',
          'Choose one small, kind action you can take in the next ten minutes.',
        ],
      },
      {
        heading: 'When to seek more support',
        paragraphs: [
          'If a feeling is persistent, frightening or making daily life very difficult, consider speaking with a qualified professional. This article is general education, not a diagnosis or treatment plan.',
        ],
      },
    ],
  },
  {
    slug: 'recognising-when-to-seek-professional-support',
    title: 'Recognising when it may help to seek professional support',
    category: 'articles',
    summary:
      'Some gentle signs that it may be time to talk to a qualified professional, and how to take the first step.',
    intro:
      'Emotional wellness support can be helpful, but it is not the same as clinical care. This guide explains some signs that professional support may be worth exploring.',
    readingMinutes: 4,
    tone: 'sand',
    sections: [
      {
        heading: 'Signs worth paying attention to',
        bullets: [
          'Your sleep, appetite or energy has changed noticeably and does not settle.',
          'You feel unable to cope with daily tasks for more than a short period.',
          'You are relying on alcohol or other substances to get through the day.',
          'You feel hopeless, numb, or disconnected from people and things you usually value.',
          'You have thoughts of harming yourself or someone else.',
        ],
      },
      {
        heading: 'If something feels urgent',
        paragraphs: [
          'If you or someone else is in immediate danger, contact your local emergency number or go to the nearest emergency department. Do not wait for a website reply.',
        ],
      },
      {
        heading: 'Taking the first step',
        paragraphs: [
          'A general practitioner can be a useful starting point, as can a licensed mental health professional or a local health service. You can ask what kind of support is available and what it involves. It is okay to ask questions before deciding.',
        ],
      },
      {
        heading: 'What MindCare can and cannot do',
        paragraphs: [
          'MindCare can offer non-clinical listening and everyday emotional wellness support. We cannot diagnose, prescribe or provide emergency care. If you need clinical support, we encourage you to seek it.',
        ],
      },
    ],
  },
  {
    slug: 'building-a-simple-self-care-routine',
    title: 'Building a simple self-care routine',
    category: 'self-care-tips',
    summary: 'A realistic approach to self-care that starts small and does not become another task.',
    intro:
      'Self-care is often described as bubble baths and big changes. In everyday life, it is usually smaller and more ordinary: food, rest, movement, connection and a little kindness toward yourself.',
    readingMinutes: 4,
    tone: 'cream',
    sections: [
      {
        heading: 'Start with the basics',
        paragraphs: [
          'Before adding anything new, check what is already running low: sleep, meals, water, movement or time with someone who feels safe. Restoring one basic need can be more useful than adding ten new habits.',
        ],
      },
      {
        heading: 'Choose one anchor',
        paragraphs: [
          'Pick one small action you can repeat on ordinary days. It might be a five-minute pause after lunch, a short walk, a glass of water before your first message of the day, or ten minutes away from your phone before bed.',
        ],
      },
      {
        heading: 'Keep it kind',
        bullets: [
          'Choose something you would offer a friend, not a punishment.',
          'Expect imperfect days; a missed day is not a failure.',
          'Ask whether the routine is helping you feel more resourced, not more stretched.',
        ],
      },
      {
        heading: 'A note on pressure',
        paragraphs: [
          'If the idea of self-care feels exhausting, that is worth noticing. Support from a qualified professional can help when everyday strategies are not enough.',
        ],
      },
    ],
  },
  {
    slug: 'five-minute-grounding-practices',
    title: 'Five-minute grounding practices',
    category: 'self-care-tips',
    summary: 'Three simple ways to settle your attention when your mind feels busy or scattered.',
    intro:
      'Grounding is a general wellness practice that can help you bring attention back to the present moment. It is not a treatment for trauma or anxiety, and you can stop at any point.',
    readingMinutes: 3,
    tone: 'sage',
    sections: [
      {
        heading: 'Notice five things',
        paragraphs: [
          'Look around and name five things you can see, four you can feel, three you can hear, two you can smell and one you can taste. Go slowly. The aim is not to feel a particular way; the aim is simply to notice.',
        ],
      },
      {
        heading: 'A longer exhale',
        paragraphs: [
          'Breathe in for a comfortable count of four and out for six. Repeat three to five times. Keep the breath gentle — never force it. If you feel dizzy, return to your normal breathing.',
        ],
      },
      {
        heading: 'Feet and surface',
        paragraphs: [
          'Press your feet into the floor and notice the surface underneath you. Name the temperature of the room and the texture of what you are sitting on. Let the support be there.',
        ],
      },
      {
        heading: 'A gentle reminder',
        paragraphs: [
          'Grounding practices can support everyday wellbeing, but they do not replace professional care. If you feel unsafe or overwhelmed, contact a trusted person or local support service.',
        ],
      },
    ],
  },
  {
    slug: 'journaling-for-self-reflection',
    title: 'Journaling for self-reflection',
    category: 'activities',
    summary: 'A low-pressure journaling activity with three prompts you can use in ten minutes.',
    intro:
      'Journaling does not need to be polished or daily. It can be a private place to put down what is circling in your mind, so you can look at it with a little more distance.',
    readingMinutes: 4,
    tone: 'sand',
    sections: [
      {
        heading: 'Set a gentle container',
        paragraphs: [
          'Choose ten minutes and one or two prompts. Write without editing. If you get stuck, write “I notice…” and continue. You never have to share what you write.',
        ],
      },
      {
        heading: 'Three prompts',
        bullets: [
          'What has been taking up the most space in my mind this week?',
          'What do I wish someone understood about how I have been feeling?',
          'What is one small thing that helped, even briefly?',
        ],
      },
      {
        heading: 'Close with care',
        paragraphs: [
          'Before you finish, write one sentence you would say to a friend in your situation. Then close the notebook. You can return later or not at all.',
        ],
      },
      {
        heading: 'If writing brings up a lot',
        paragraphs: [
          'It is okay to stop. If difficult material keeps coming up, consider talking with a qualified professional who can support you safely.',
        ],
      },
    ],
  },
  {
    slug: 'a-kindness-pause',
    title: 'A three-step kindness pause',
    category: 'activities',
    summary: 'A short reflective activity for moments when you are being hard on yourself.',
    intro:
      'Self-criticism can feel automatic. This activity offers a small pause between the thought and the next action. It is a general wellness exercise, not a clinical intervention.',
    readingMinutes: 3,
    tone: 'cream',
    sections: [
      {
        heading: 'Step one: notice',
        paragraphs: [
          'Say silently, “This is a hard moment.” Try to name the feeling without adding a story about why you should not feel it.',
        ],
      },
      {
        heading: 'Step two: remember',
        paragraphs: [
          'Say, “Hard moments are part of being human.” This is not about minimising what happened. It is about remembering that you are not the only person who struggles.',
        ],
      },
      {
        heading: 'Step three: offer something small',
        paragraphs: [
          'Ask, “What would be a kind next step?” It might be a glass of water, a message to a friend, a five-minute break, or asking for help. Choose one if you can.',
        ],
      },
      {
        heading: 'A note',
        paragraphs: [
          'If being kind to yourself feels unfamiliar or distressing, that is okay. A qualified professional can help you explore that safely.',
        ],
      },
    ],
  },
  {
    slug: 'weekly-reflection-worksheet',
    title: 'Weekly reflection worksheet',
    category: 'guides',
    summary: 'Seven quiet questions for a ten-minute weekly check-in with yourself.',
    intro:
      'This worksheet is designed as a gentle weekly pause. Copy the questions into a notebook or use them as a conversation starter with someone you trust.',
    readingMinutes: 3,
    tone: 'forest',
    sections: [
      {
        heading: 'Questions to sit with',
        bullets: [
          'What felt heavy this week, and what made it slightly lighter?',
          'When did I feel most like myself?',
          'What did I need that I found hard to ask for?',
          'What boundary helped me, or might help me next week?',
          'Who or what felt supportive?',
          'What is one thing I can let be imperfect?',
          'What is one small act of care I can offer myself next week?',
        ],
      },
      {
        heading: 'How to use it',
        paragraphs: [
          'You do not need to answer every question. Choose the ones that feel useful. There are no right answers, and you can skip anything that does not feel comfortable.',
        ],
      },
      {
        heading: 'When to reach out',
        paragraphs: [
          'If these reflections keep bringing up distress, hopelessness or safety concerns, please reach out to a qualified professional or local support service.',
        ],
      },
    ],
  },
  {
    slug: 'preparing-for-a-first-conversation',
    title: 'Preparing for a first conversation',
    category: 'guides',
    summary: 'A simple checklist for what to expect and what you may want to bring to an initial chat.',
    intro:
      'A first conversation can feel unfamiliar. This short guide explains what a non-clinical introductory chat may involve and how to prepare without over-preparing.',
    readingMinutes: 4,
    tone: 'sage',
    sections: [
      {
        heading: 'What to expect',
        bullets: [
          'A short, unhurried conversation about what you are looking for.',
          'Space to ask questions about how MindCare works.',
          'An honest explanation of what MindCare can and cannot offer.',
          'No diagnosis, assessment or pressure to continue.',
        ],
      },
      {
        heading: 'What you may want to think about',
        bullets: [
          'What made you consider reaching out now?',
          'How you would prefer to communicate: WhatsApp, Google Meet or email.',
          'What days or times generally suit you.',
          'Anything that would help you feel comfortable in the conversation.',
        ],
      },
      {
        heading: 'What not to share yet',
        paragraphs: [
          'You do not need to share symptoms, diagnoses, trauma history or medication details in a first message. Keep it simple. More can be discussed when you feel ready, with the right professional support if needed.',
        ],
      },
      {
        heading: 'Before you begin',
        paragraphs: [
          'Find a quiet, private spot for an online conversation. Use headphones if that helps. If you feel unsafe or in crisis, contact local emergency services instead of waiting for a reply.',
        ],
      },
    ],
  },
];

export const resourceBySlug = new Map(resources.map((resource) => [resource.slug, resource]));

export const featuredResources: ReadonlyArray<Resource> = [
  resources[0]!,
  resources[2]!,
  resources[4]!,
];
