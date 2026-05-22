export const ASSETS = {
  logo: {
    src: '/images/ffi-logo.jpeg', 
    alt: 'Future Founders Institute Logo',
    width: 280,
    height: 90,
  },
  hero: {
    // Add paths for your hero section images here
    mainImage: '/images/hero-image.jpg', 
    floatingElement: '/images/hero-float.png',
  },
  about: {
    // Add paths for your about section images here
    teamPhoto: '/images/about-team.jpg',
  },
  startupKit: {
    // Add paths for your startup kit section images here
    boxMockup: '/images/startup-kit-box.png',
  }
} as const;
