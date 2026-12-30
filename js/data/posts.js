const posts = [
  {
    items: [
      // Log current time and date for the new post with the snippet 'log-time'
      // => enters day, month, day number. year and time in hour, minutes, seconds
      // Use tags: general, updates
      {
        title: "My first thought",
        note: "my first note",
        tags: ["general"],
        timedate: "Friday, December 25, 2026 | 20:53:14",
      },
      {
        title: "My second thought",
        note: "This should be at the top, I have to reverse the order in which these are shown",
        tags: ["general"],
        timedate: "Friday, December 25, 2026 | 20:54:26",
      },
      {
        title: "Third attempt",
        note: "Let's see if I can reverse this, or maybe just put the thing in order",
        tags: ["general"],
        timedate: "Friday, December 25, 2026 | 20:54:44",
      },
      {
        title: "Version 0.1 official",
        timedate: "Friday, December 25, 2026 | 20:54:44",
        tags: ["general", "updates"],
        note: "I managed to get this to a point I kind of like. There's manual work involved, but it's fine. For my skill level in frontend development, this is a solution to do what I want do for  practice, what I want to show and achieve",
      },
      {
        title: "More improvements",
        note: "I improved the color theme for the about page and also added the about page. The snippet to put the date manually in these posts is now one command for the whole line",
        tags: ["general", "updates"],
        timedate: "Saturday, December 26, 2026 | 01:04:11",
      },
      {
        title: "Early version of posts filter",
        note: "An early version of a filter using tags is in place. I also improved the way to show the posts, filters, etc. The styles for filter buttons is pending.",
        tags: ["updates"],
        timedate: "Tuesday, December 29, 2026 | 14:13:15",
      },
      {
        title: "Buttons and posts style",
        note: "Tags buttons are now styled, also the post containers have what I find now as a more appealling color to the aesthetic I'm looking for. I changed some of the `hn` titles style too. I still need to check mobile screen sizes for margins and paddings, and some styling.",
        tags: ["updates"],
        timedate: "Wednesday, December 30, 2026 | 11:41:40",
      },
    ],
  },
];

export { posts };
