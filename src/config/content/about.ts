/**
 * "My story": the personal extra below Contact. Edit the text here.
 * GUESS lines are my wording around facts you gave me (move to Berlin on a Chancenkarte, the four hobbies): check them.
 */
export const about = {
  tape: "Extra",
  title: "My story",
  alias: "off the board",
  paragraphs: [
    "I grew up in India, studied computer science at IIEST Shibpur, and then spent two years at PwC building products for colleagues around the world.",
    // GUESS: "next chapter", "settling in", "learning German" (CV says German B1)
    "In December 2026 I moved to Berlin on a Chancenkarte to start the next chapter. I'm settling in, still learning German, and looking for the right team to build with.",
    // GUESS: the line about what the hobbies are for
    "Away from the screen I like to be outside and moving, and I always have a book on the go.",
  ],
  hobbiesTitle: "Off the keyboard",
  hobbies: [
    { icon: "🥾", label: "Hiking" },
    { icon: "🏔️", label: "Trekking" },
    { icon: "🏃", label: "Marathon running" },
    { icon: "📚", label: "Reading books" },
  ],
  /** the book card: replace the title (and add an author) when you want it shown */
  book: {
    label: "Last read",
    title: "[book title]",
    author: "",
  },
};
