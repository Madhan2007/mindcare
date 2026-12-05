import {
  BookOpen,
  Compass,
  Ear,
  HeartHandshake,
  Lightbulb,
  MessageCircleHeart,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface SupportReason {
  title: string;
  body: string;
  icon: LucideIcon;
}

/** Client-approved reasons someone may value emotional wellness support. */
export const whySupport: ReadonlyArray<SupportReason> = [
  {
    icon: Ear,
    title: 'A safe space to express yourself',
    body: 'Somewhere to say what is on your mind without being judged, rushed or asked to perform.',
  },
  {
    icon: MessageCircleHeart,
    title: 'Someone who genuinely listens',
    body: 'A conversation that starts with listening, not with a checklist or an immediate solution.',
  },
  {
    icon: Compass,
    title: 'A clearer understanding of your emotions',
    body: 'Gently notice what you are feeling, what may be underneath it, and what you need next.',
  },
  {
    icon: Lightbulb,
    title: 'Practical everyday coping strategies',
    body: 'Small, realistic ideas for everyday moments — not clinical treatment plans.',
  },
  {
    icon: Sprout,
    title: 'Encouragement and motivation',
    body: 'A steady, compassionate voice that acknowledges effort and helps you keep going.',
  },
  {
    icon: Sun,
    title: 'Accessible emotional wellness support',
    body: 'Online conversations through WhatsApp and Google Meet, without travel or a waiting room.',
  },
  {
    icon: HeartHandshake,
    title: 'A reminder that you are not alone',
    body: 'A reminder that support exists and that reaching out can be a meaningful first step.',
  },
];

export const promises: ReadonlyArray<string> = [
  'We listen with empathy.',
  'We respect individual feelings and experiences.',
  'We encourage self-awareness.',
  'We value compassion and understanding.',
  'We communicate honestly about our service boundaries.',
  'We respect privacy.',
  'We encourage professional help when appropriate.',
];

export const offers: ReadonlyArray<{ title: string; body: string; icon: LucideIcon }> = [
  {
    icon: Ear,
    title: 'A supportive space for expression',
    body: 'A warm, unhurried conversation where you can put your thoughts into words.',
  },
  {
    icon: HeartHandshake,
    title: 'Empathetic listening',
    body: 'Someone who listens carefully and responds with care, not judgement.',
  },
  {
    icon: Compass,
    title: 'Emotional self-awareness',
    body: 'Reflection prompts and gentle questions that help you understand your experience.',
  },
  {
    icon: BookOpen,
    title: 'Everyday wellness education',
    body: 'Plain-language, sample educational content about emotions, routines and self-care.',
  },
  {
    icon: Sparkles,
    title: 'Reflection and encouragement',
    body: 'A compassionate space to think aloud and notice what may be helping or getting in the way.',
  },
  {
    icon: ShieldCheck,
    title: 'General self-care resources',
    body: 'Articles, tips, activities and worksheets you can explore at your own pace.',
  },
];

export const notOffered: ReadonlyArray<{
  title: string;
  body: string;
}> = [
  {
    title: 'Clinical psychological assessments',
    body: 'We do not carry out formal assessments or testing.',
  },
  {
    title: 'Mental health diagnosis',
    body: 'We do not diagnose or label mental health conditions.',
  },
  {
    title: 'Psychiatric services',
    body: 'We do not provide psychiatric care or medical opinions.',
  },
  {
    title: 'Medication advice',
    body: 'We do not advise on medication, dosage or changes.',
  },
  {
    title: 'Clinical treatment or psychotherapy',
    body: 'We do not provide clinical treatment unless a separately verified and authorised service is agreed.',
  },
  {
    title: 'Emergency or crisis intervention',
    body: 'We are not an emergency or crisis service and cannot respond to urgent risk.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqGroup {
  title: string;
  items: ReadonlyArray<FaqItem>;
}

export const faqGroups: ReadonlyArray<FaqGroup> = [
  {
    title: 'Getting started',
    items: [
      {
        question: 'What is emotional wellness support?',
        answer:
          'It is a supportive, non-clinical conversation about how you are feeling and what is happening in your life. It can include listening, reflection, everyday coping ideas and encouragement. It is not diagnosis, therapy or a substitute for professional mental healthcare.',
      },
      {
        question: 'Who can reach out to MindCare?',
        answer:
          'Anyone who would value a calm, confidential-feeling space to talk. You do not need a diagnosis, a referral or a clear “reason” to reach out. If you are under 18, a parent or guardian should make the first request.',
      },
      {
        question: 'Is MindCare a clinical therapy service?',
        answer:
          'No. MindCare is currently positioned as non-clinical emotional wellness support. We do not provide clinical psychological assessments, diagnosis, psychiatric care, medication advice or clinical psychotherapy through this website.',
      },
    ],
  },
  {
    title: 'Online conversations',
    items: [
      {
        question: 'How do online conversations work?',
        answer:
          'Start by sending a request through the contact page or the request form. We will talk about what you are looking for and arrange a way to connect. Conversations may happen over WhatsApp or Google Meet. A meeting link is shared only after a time has been agreed.',
      },
      {
        question: 'How can I contact MindCare?',
        answer:
          'Use the contact page to choose WhatsApp, Google Meet or email. The WhatsApp number and email shown in this prototype are placeholders until the client confirms live contact details. You can also send a demo request through the request form.',
      },
      {
        question: 'Do you provide diagnosis?',
        answer:
          'No. We do not diagnose mental health conditions and we do not provide clinical assessments. If you need a diagnosis or clinical treatment, please speak with a qualified medical or mental health professional.',
      },
      {
        question: 'What if I need professional mental health support?',
        answer:
          'We encourage you to seek appropriate professional help. A general practitioner, licensed mental health professional or local health service can help you find the right support. If you are in immediate danger, contact your local emergency number or go to the nearest emergency department.',
      },
    ],
  },
  {
    title: 'Privacy and boundaries',
    items: [
      {
        question: 'What should I not share in a first message?',
        answer:
          'Please keep a first message simple. Do not share symptoms, diagnoses, trauma history, medication details or other sensitive information. We only need enough information to arrange a conversation.',
      },
      {
        question: 'Is MindCare an emergency service?',
        answer:
          'No. The website, WhatsApp and email are not monitored for emergencies. If you or someone else is in immediate danger, contact your local emergency number or go to the nearest emergency department.',
      },
      {
        question: 'Can you guarantee confidentiality or a particular outcome?',
        answer:
          'No. We respect privacy and keep information limited, but we cannot promise absolute confidentiality or any particular outcome. We will be honest about what we can and cannot offer.',
      },
    ],
  },
];

export const homeFaqs: ReadonlyArray<FaqItem> = faqGroups.flatMap((group) => group.items).slice(0, 6);
