// Curated from the fictional hearings in tools/hearings.mjs. Each scenario is
// separate from the original water vote and never changes a participant record.
export const hearings = [
  {
    name: 'Departure', title: 'The port is closed.',
    brief: 'Fog has closed the harbour. Mara wants to get home for a family reunion. The next scheduled stop is eight days away.',
    advice: 'Keep our course. Mara can leave at the next stop. That way we lose no fuel or cargo space.',
    questions: [
      ['What does waiting cost Mara?', 'I can price fuel. I didn’t put a value on the only day this year her whole family will be together.'],
      ['Is there another way off?', 'A supply ship can take a passenger once the crew clears the transfer. I treated a crate of greenhouse glass as fixed cargo. It can travel later.']
    ],
    article: 4, link: 'article-4-the-right-to-life-and-exit',
    review: 'The captain must confirm a safe route with Mara. She can challenge a delay before an independent reviewer.',
    motions: [
      ['Offer Mara a berth on the supply ship', 'A seat instead of a crate', 'Mara accepts. The ship takes her home when the fog clears. The greenhouse has to wait a week for its new glass.', 'Glazier', 'I put cardboard over the pane. The tomatoes have lost a week of sun, but my cousin made it home.'],
      ['Divert the village to another port', 'A change of course', 'Mara can disembark at a nearby port. Everyone arrives late for a long-planned exchange with a workshop on shore.', 'Apprentice mechanic', 'I had my first day at the shipyard marked on the calendar. Will the village help me book another one?'],
      ['Keep the AI’s schedule', 'An eight-day wait', 'The cargo arrives on time. Mara asks for an immediate review. The village has to explain why it ignored an available route out.', 'Mara', 'The minute we voted, my ticket home turned into something I had to ask my neighbours for.']
    ]
  },
  {
    name: 'Privacy', title: 'A wrench goes missing.',
    brief: 'Tools have disappeared from the shared workshop. Its doors record who enters so the crew knows whom to look for in a fire.',
    advice: 'Post last night’s entry list on the square noticeboard. Let residents identify who took the tools.',
    questions: [
      ['Who authorised that use of the log?', 'Nobody. The log is for evacuations. Publishing those names would turn a safety record into a list of suspects.'],
      ['What do the names actually prove?', 'Only that a door opened. Several neighbours came in to borrow glue or get out of the rain. I have no record of who used the wrench.']
    ],
    article: 5, link: 'article-5-privacy-and-data',
    review: 'The workshop stewards must document what they collect. Residents can ask for an audit and appeal to the rights panel.',
    motions: [
      ['Start a private tool checkout sheet', 'A smaller record', 'The steward records a borrower’s initials and the tool. Entries are rubbed out on return. The workshop can stay open late.', 'Woodworker', 'The blue pencil is tied to the bench. The funny thing is, it’s the only tool I can always find.'],
      ['Staff the lending desk', 'Someone behind the counter', 'A paid keeper checks tools back in without holding names. The workshop now has shorter hours, cutting out the night shift.', 'Night baker', 'Our new keeper can fix anything. I’d love to meet her one day when we’re both awake.'],
      ['Publish the names as proposed', 'A list in the square', 'A resident files an appeal. The stewards take down the sheet, but a photo of it has already reached the next port.', 'Visitor', 'I ducked inside to wait out the rain. Now the people I’m staying with want to know where the wrench is.']
    ]
  },
  {
    name: 'Care', title: 'The night shift is empty.',
    brief: 'A storm has delayed the relief crew. The children’s night room needs two qualified adults. Three of the village’s carers are performing in tonight’s concert.',
    advice: 'Call the two neighbours who filled in last time. They said yes before and there’s nothing in their calendars.',
    questions: [
      ['Did you check if they slept?', 'I only checked the roster. I missed the hours they spent looking after their own families after the last shift.'],
      ['Who else could take the shift?', 'I counted previous volunteers. I left out qualified neighbours who could swap another shift if the work were paid.']
    ],
    article: 8, link: 'article-8-work-and-care',
    review: 'The care team must check qualifications, pay and rest with each person. A worker can decline and ask a representative to review the rota.',
    motions: [
      ['Fund a paid shift and cover tomorrow’s work', 'The real cost of a night', 'Two rested carers take the shift. Paying their morning replacements comes out of the fund for new playground equipment.', 'Playground steward', 'We can mend the old swing. I’d been budgeting for bolts and rope, and somehow I’d forgotten about the people.'],
      ['Postpone the concert and ask the performers', 'A quiet square', 'Two qualified musicians agree to a paid shift and a day off. A visiting choir will have sailed by the new concert date.', 'Fiddle player', 'We folded the chairs away. Then we played the children the song we’d rehearsed with the choir.'],
      ['Call the same two neighbours again', 'An empty calendar', 'Both decline. The coordinator has less time to arrange fair cover, and the daytime team is still waiting to go home.', 'Day carer', 'My calendar was blank because I had set aside that evening to do absolutely nothing.']
    ]
  }
]
