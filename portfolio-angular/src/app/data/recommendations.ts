export interface Recommendation {
  paragraphs: string[];
  initials: string;
  name: string;
  role: string;
  date: string;
}

export const RECOMMENDATIONS: Recommendation[] = [
  {
    paragraphs: [
      'I had the pleasure of working with Mushfiq as a university project partner, and I can confidently say he is one of the most dedicated and talented individuals I’ve collaborated with. His problem-solving skills and ability to think critically stood out, especially when we worked on the Algorithm Visualizer project. He consistently approached challenges with a structured mindset, ensuring that we built an efficient and user-friendly solution.',
      'Now, as a .NET Developer, Mushfiq continues to demonstrate his strong technical expertise and commitment to growth. His teamwork and communication skills make him a valuable asset to any team — he listens, collaborates, and always brings fresh ideas to the table. Beyond that, his eagerness to learn and improve sets him apart.',
      'I have no doubt that Mushfiq will continue to excel in his career, and I highly recommend him to anyone looking for a skilled and dedicated developer.',
    ],
    initials: 'AN',
    name: 'Al Shahriar Niloy',
    role: 'Software Engineer, Sapia.ai',
    date: '7 March 2025',
  },
];
