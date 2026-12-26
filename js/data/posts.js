const posts = [
  {
    items: [
      // Log current time and date for the new post with the snippet 'log-time'
      // => enters day, month, day number. year and time in hour, minutes, seconds
      {
        title: "My first thought",
        note: "my first note",
        timedate: "Friday, December 25, 2026 | 20:53:14",
      },
      {
        title: "My second thought",
        note: "This should be at the top, I have to reverse the order in which these are shown",
        timedate: "Friday, December 25, 2026 | 20:54:26",
      },
      {
        title: "Third attempt",
        note: "Let's see if I can reverse this, or maybe just put the thing in order",
        timedate: "Friday, December 25, 2026 | 20:54:44",
      },
      {
        title: "Version 0.1 official",
        timedate: "Friday, December 25, 2026 | 20:54:44",
        note: "I managed to get this to a point I kind of like. There's manual work involved, but it's fine. For my skill level in frontend development, this is a solution to do what I want do for  practice, what I want to show and achieve",
      },
      {
        title: "More improvements",
        note: "I improved the color theme for the about page and also added the about page. The snippet to put the date manually in these posts is now one command for the whole line",
        timedate: "Saturday, December 26, 2026 | 01:04:11",
      },
    ],
  },
];

export { posts };
