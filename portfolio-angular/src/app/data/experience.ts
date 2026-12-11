import { Entry } from './entry';

/** Used by both the About section (short list) and the Resume section (full detail). */
export const EXPERIENCE: Entry[] = [
  {
    title: 'Software Engineer',
    subtitle: 'Advanced Software Development',
    type: 'Full-time',
    date: 'Jul 2025 – Present',
    location: 'Morning Glory, Concord Colosseum, House# 19, Road 13C, Dhaka 1213',
    summary:
      'Currently working as a Software Engineer on the QTP (Quick Transaction Pro) project for Standard Chartered Bank, in collaboration with Advanced Software Development.',
    bullets: [
      'Design and develop software applications using .NET Core, ensuring that they are scalable, maintainable, and meet business requirements.',
      'Create and maintain relational databases, and optimize their performance and scalability.',
      'Collaborate with cross-functional teams, including product owners, architects, and QA engineers, to ensure that software projects are delivered on time and to the highest quality standards.',
      'Develop and maintain technical documentation, including design specifications, user manuals, and test plans.',
    ],
    demos: [
      {
        label: 'QTP Demo',
        href: 'https://qtp.prod03.asdbd.com/',
        client: 'Standard Chartered Bank',
        note: 'Private — access available upon request',
      },
      {
        label: 'CADMS Demo',
        href: 'https://cadms.bongobani.com',
        client: 'City Bank',
        note: 'Private — access available upon request',
      },
    ],
  },
  {
    title: 'Software Engineer',
    subtitle: 'NexKraft Limited',
    type: 'Full-time',
    date: 'Sep 2023 – Jun 2025',
    location: '50 Lake Circus, Panthapath, Dhaka',
    bullets: [
      'Created and modified login functionality for the gateway and portal, ensuring proper user access and refining security measures.',
      'Developed a bulk payment feature capable of operating in both synchronous and asynchronous modes, complete with transaction record file creation.',
      'Developed and modified the Software Development Kit for integrating the bulk payment feature into client websites.',
      'Worked on essential backend functionality within the TIB Finance project, enhancing data flow and operational efficiency.',
      'Successfully introduced the Interac payment method, expanding payment options across the Gateway, Portal, and DropIn projects.',
    ],
  },
  {
    title: 'Junior Software Engineer',
    subtitle: 'CMED Health Limited',
    type: 'Full-time',
    date: 'Mar 2022 – Feb 2023',
    location: 'Mohakhali DOHS, Dhaka',
    bullets: [
      'Designed and developed software applications using .NET Core, ensuring they were scalable, maintainable, and met business requirements.',
      'Created and maintained relational databases, optimizing their performance and scalability.',
      'Collaborated with cross-functional teams, including product owners, architects, and QA engineers, to deliver software projects on time and to a high quality standard.',
      'Developed and maintained technical documentation.',
    ],
  },
];
