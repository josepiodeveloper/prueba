export const AVATAR_GRADIENTS = [
  'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
  'linear-gradient(135deg, #f87171 0%, #ef4444 100%)',
  'linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)',
  'linear-gradient(135deg, #fbbf24 0%, #ea580c 100%)',
  'linear-gradient(135deg, #c084fc 0%, #9333ea 100%)',
  'linear-gradient(135deg, #bef264 0%, #84cc16 100%)'
];

export function generateAvatarGradient(name: string): string {
  let hash = 0;
  
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  const index = Math.abs(hash) % AVATAR_GRADIENTS.length;
  
  return AVATAR_GRADIENTS[index];
}

export function getAvatarStyles(name: string) {
  return {
    background: generateAvatarGradient(name),
    color: '#FFFFFF',  
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(part => part[0])
    .filter(Boolean)
    .join('')
    .toUpperCase()
    .substring(0, 2);
}