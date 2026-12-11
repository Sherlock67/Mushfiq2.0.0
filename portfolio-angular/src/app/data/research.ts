import { Entry } from './entry';

export const PUBLICATIONS: Entry[] = [
  {
    title:
      'Hybrid Ensemble of Quantitative Striatal Features and a 3D Convolutional Network for DaT-SPECT Classification',
    subtitle:
      '5th International Conference on Robotics, Electrical and Signal Processing Techniques 2027',
    date: '7–8 Jan 2027',
    location: 'Accepted — presentation upcoming',
    summary:
      'Co-authored with Ananta Roy. DaT-SPECT is the standard test for Parkinsonian disorders, but visual reads are subjective. This paper classifies a scan as normal or abnormal without relying on a brain atlas or a scanner-specific normal database.',
    bullets: [
      'Averages two models with equal weight: a gradient-boosted classifier over 115 atlas-free striatal measurements and a compact 3D convolutional network trained from scratch.',
      'Evaluated on 1,362 multi-center examinations from the SFMN DaT Parkinson’s Challenge, using five-fold cross-validation grouped by acquisition protocol.',
      'Reached 0.959 AUROC and 0.2537 log loss in cross-validation, outperforming either model alone. The system has not yet been externally validated.',
    ],
  },
];
