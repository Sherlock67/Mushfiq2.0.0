import { Entry } from './entry';

export const COMPETITIONS: Entry[] = [
  {
    title: 'DaT Parkinson’s Challenge',
    subtitle: 'Ranked 35th — private score: 0.2963 log loss, 0.9449 AUROC',
    bullets: [
      'Built models predicting the probability that a dopamine transporter (DaT) scan examination is abnormal rather than normal.',
      'Distinguished normal from abnormal DaT scans using a large multicenter dataset collected and annotated by French experts.',
      'Targeted solutions that generalize across institutions, scanners and patient populations, to help make DaT scan interpretation more consistent, accessible and scalable.',
    ],
  },
];
