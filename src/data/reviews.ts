// What clients wrote on WhatsApp once their videos arrived. The words are theirs. Emoji are
// left out, stretched spellings are kept where they carry the feeling, and plain typos are
// fixed. Each one comes from a screenshot or reel the team has posted as a review.

export interface Review {
  /** One string per message, in the order they were sent. */
  lines: string[];
  who: string;
  /** What the work was, where the screenshot says. */
  about?: string;
}

export const leadReview: Review = {
  lines: [
    'You started sending us videos since the evening of our event… What timeliness! That I didn’t and don’t have to be running after you to get the videos is such blessedness.',
    'Thank you for your prompt deliveries and willingness to work out our observations to suit our exact taste. Thank you for not making it about you but about us.',
  ],
  who: 'A wedding client',
};

export const reviews: Review[] = [
  {
    lines: [
      'I’m so in love with this edit. It’s sooo cleannnnn. I’ve watched it like 2,572 times.',
      'And how the song synchronized with the video… I love it. Help me thank your team members too, they really tried.',
    ],
    who: 'Mrs Rachael',
  },
  {
    lines: [
      'You just dey burst my brain with all your videos. They are super lovely.',
      'Have shared your contact to 3 of my friends.',
    ],
    who: 'A bridal shower client',
  },
  {
    lines: ['You did so well. I love it.'],
    who: 'Mirah’s Kitchen',
    about: 'on their content reel',
  },
];
