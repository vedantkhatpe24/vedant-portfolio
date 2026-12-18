/*
  YOUR WORK
  Add one block per project, with the client's work first. For a YouTube video,
  paste the normal YouTube URL into mediaUrl, e.g.
  https://www.youtube.com/watch?v=VIDEO_ID

  client is shown under the title (use the client or channel name, with their permission).

  category must be one of:
  editing | cinematography | graphic-design | photography

  mediaType must be: video | image
  thumbnailUrl: put images in assets/images/ (keep them under about 300 KB each).
*/
window.PORTFOLIO_PROJECTS = [
  {
    id: "project-01",
    title: "Podcast Edit — Episode 01",
    category: "editing",
    categoryLabel: "VIDEO EDITING",
    description: "A conversation-led podcast edit.",
    client: "PODCAST / YOUTUBE",
    year: "2026",
    thumbnailUrl: "assets/images/Podcast.jpg",
    mediaType: "video",
    mediaUrl: "https://youtu.be/T9k4iwJrXTo?si=azQbMvsFMg_gwFh0",
    featured: true
  },
  {
    id: "project-02",
    title: "Visual Story — Short Film",
    category: "cinematography",
    categoryLabel: "CINEMATOGRAPHY",
    description: "A cinematic project built around composition, movement and natural light.",
    client: "SHORT FILM",
    year: "2026",
    thumbnailUrl: "assets/images/abc.jpg",
    mediaType: "video",
    mediaUrl: "https://www.youtube.com/watch?v=uuPh6_bKJ1U",
    featured: true
  },
  /* DEMO REELS: replace mediaUrl with your real YouTube Shorts link (https://www.youtube.com/shorts/VIDEO_ID),
     the thumbnail with your own image, and the title/client. format: "reel" puts a project in the Reels row. */
  {
    id: "reel-01", format: "reel", title: "Demo Reel 01", category: "editing", categoryLabel: "REEL",
    description: "Demo reel. Replace the link and thumbnail with your own.", client: "DEMO CLIENT", year: "2026",
    thumbnailUrl: "assets/images/reel-demo-1.jpg", mediaType: "video", mediaUrl: "https://www.youtube.com/shorts/DEMOSHORT01", featured: false
  },
  {
    id: "reel-02", format: "reel", title: "Demo Reel 02", category: "editing", categoryLabel: "REEL",
    description: "Demo reel. Replace the link and thumbnail with your own.", client: "DEMO CLIENT", year: "2026",
    thumbnailUrl: "assets/images/reel-demo-2.jpg", mediaType: "video", mediaUrl: "https://www.youtube.com/shorts/DEMOSHORT02", featured: false
  },
  {
    id: "reel-03", format: "reel", title: "Demo Reel 03", category: "editing", categoryLabel: "REEL",
    description: "Demo reel. Replace the link and thumbnail with your own.", client: "DEMO CLIENT", year: "2026",
    thumbnailUrl: "assets/images/reel-demo-3.jpg", mediaType: "video", mediaUrl: "https://www.youtube.com/shorts/DEMOSHORT03", featured: false
  }
  /* Add more like this (remember the comma after the block above):
  ,{
    id: "project-03",
    title: "Client video title",
    category: "editing",
    categoryLabel: "VIDEO EDITING",
    description: "One line on what you did: edit, shoot, captions, motion graphics.",
    client: "CLIENT NAME",
    year: "2026",
    thumbnailUrl: "assets/images/your-thumbnail.jpg",
    mediaType: "video",
    mediaUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
    featured: false
  }
  */
];
