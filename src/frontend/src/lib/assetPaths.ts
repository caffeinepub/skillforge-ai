export const ASSET_PATHS = {
  hero: '/assets/generated/hero-bg.dim_1920x1080.png',
  icons: {
    ai: '/assets/generated/ai-icon.dim_256x256.png',
    software: '/assets/generated/software-icon.dim_256x256.png',
    game: '/assets/generated/game-icon.dim_256x256.png',
    security: '/assets/generated/security-icon.dim_256x256.png',
    robotics: '/assets/generated/robotics-icon.dim_256x256.png',
  },
  badges: {
    beginner: '/assets/generated/badge-beginner.dim_128x128.png',
    intermediate: '/assets/generated/badge-intermediate.dim_128x128.png',
    advanced: '/assets/generated/badge-advanced.dim_128x128.png',
    streak: '/assets/generated/badge-streak.dim_128x128.png',
    certified: '/assets/generated/badge-certified.dim_128x128.png',
  },
} as const;

export function getCategoryIcon(category: string): string {
  switch (category) {
    case 'aiDataScience':
      return ASSET_PATHS.icons.ai;
    case 'softwareDevelopment':
      return ASSET_PATHS.icons.software;
    case 'gameDevelopment':
      return ASSET_PATHS.icons.game;
    case 'cybersecurity':
      return ASSET_PATHS.icons.security;
    case 'robotics':
      return ASSET_PATHS.icons.robotics;
    default:
      return ASSET_PATHS.icons.software;
  }
}

export function getCategoryName(category: string): string {
  switch (category) {
    case 'aiDataScience':
      return 'AI & Data Science';
    case 'softwareDevelopment':
      return 'Software Development';
    case 'gameDevelopment':
      return 'Game Development';
    case 'cybersecurity':
      return 'Cybersecurity';
    case 'robotics':
      return 'Robotics & IoT';
    default:
      return category;
  }
}
