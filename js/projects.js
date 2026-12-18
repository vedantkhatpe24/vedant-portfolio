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
    title: "Storytelling Informative Video",
    category: "Fast Pace Editing",
    categoryLabel: "EDITING",
    description: "A cinematic project built around composition, movement and natural light.",
    client: "SHORT FILM",
    year: "2026",
    thumbnailUrl: "assets/images/Sharma.jpg",
    mediaType: "video",
    mediaUrl: "https://youtu.be/FVKmDPB0qTo?si=4MVZvYOQbIo62hPQ",
    featured: true
  },
   {
    id: "project-01",
    title: "Podcast Shoot & Edit",
    category: "editing",
    categoryLabel: "VIDEO EDITING & SHOOTING",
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
    thumbnailUrl: "assets/images/thumb1.jpg",
    mediaType: "video",
    mediaUrl: "https://www.youtube.com/watch?v=uuPh6_bKJ1U",
    featured: true
  },

  /* DEMO REELS: replace mediaUrl with your real YouTube Shorts link (https://www.youtube.com/shorts/VIDEO_ID),
     the thumbnail with your own image, and the title/client. format: "reel" puts a project in the Reels row. */
  {
    id: "reel-01", format: "reel", title: "Health Care Reel", category: "editing", categoryLabel: "REEL",
    description: "Health care themed reel. Edited using Premiere Pro and color graded with DaVinci Resolve", client: "Dr.Sana", year: "2026",
    thumbnailUrl: "assets/images/health1.webp", mediaType: "video", mediaUrl: "https://youtube.com/shorts/eRL_hlpXnSI?feature=share", featured: false
  },
  {
    id: "reel-02", format: "reel", title: "Interior Design Reel", category: "editing", categoryLabel: "REEL",
    description: "Interior design themed reel. Edited using Premiere Pro and color graded with DaVinci Resolve", client: "Design Studio", year: "2026",
    thumbnailUrl: "assets/images/interior2.webp", mediaType: "video", mediaUrl: "https://youtube.com/shorts/Vptn-qv6ALU?feature=share", featured: false
  },
  {
    id: "reel-03", format: "reel", title: "Fast Pace Reel", category: "editing", categoryLabel: "REEL",
    description: "Fast-paced reel showcasing dynamic editing techniques.", client: "Pin Clips", year: "2026",
    thumbnailUrl: "assets/images/fastpace.webp", mediaType: "video", mediaUrl: "https://www.youtube.com/shorts/DK1FWTs-fDw", featured: false
  },
  {
    id: "reel-04", format: "reel", title: "Education Institution Reel", category: "editing", categoryLabel: "REEL",
    description: "Education institution themed reel.", client: "WINSOME EI", year: "2026",
    thumbnailUrl: "assets/images/education1.webp", mediaType: "video", mediaUrl: "https://youtube.com/shorts/Jk0ZkjwfLDI?feature=share", featured: false
  },
  {
    id: "reel-05", format: "reel", title: "Cafe Reel", category: "editing", categoryLabel: "REEL",
    description: "Cafe themed reel.", client: "QUA CAFE", year: "2026",
    thumbnailUrl: "assets/images/cafe1.webp", mediaType: "video", mediaUrl: "https://youtube.com/shorts/ANkFPSMPFoI?feature=share", featured: false
  },
  {
    id: "reel-06", format: "reel", title: "Saloon Reel", category: "editing", categoryLabel: "REEL",
    description: "Saloon themed reel.", client: "Saloon Owner", year: "2026",
    thumbnailUrl: "assets/images/beauty1.webp", mediaType: "video", mediaUrl: "https://youtube.com/shorts/Gm2taaKDdWA?feature=share", featured: false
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
