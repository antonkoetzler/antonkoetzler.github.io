export type Image = { src: string; alt: string };

const devicon = (name: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-original.svg`;

const simpleIcon = (name: string, color?: string) =>
  `https://cdn.simpleicons.org/${name}${color ? `/${color}` : ''}`;

class ImageStore {
  // Local assets
  static me: Image = { src: 'assets/images/me.png', alt: 'Me' };
  static doutorie: Image = {
    src: 'assets/images/doutorie.svg',
    alt: 'Doutor-IE',
  };
  static ollyolly: Image = {
    src: 'assets/images/ollyolly.webp',
    alt: 'Olly Olly',
  };
  static prolog: Image = { src: 'assets/images/prolog.png', alt: 'Prolog App' };
  static tamagui: Image = { src: 'assets/images/tamagui.svg', alt: 'Tamagui' };
  static opencode: Image = {
    src: 'assets/images/opencode.svg',
    alt: 'OpenCode',
  };

  // Languages
  static dart: Image = { src: devicon('dart'), alt: 'Dart' };
  static typescript: Image = { src: devicon('typescript'), alt: 'TypeScript' };
  static python: Image = { src: devicon('python'), alt: 'Python' };
  static rust: Image = { src: simpleIcon('rust', 'white'), alt: 'Rust' };
  static bash: Image = {
    src: simpleIcon('gnubash', 'white'),
    alt: 'Bash',
  };

  // Tech Stack
  static flutter: Image = { src: devicon('flutter'), alt: 'Flutter' };
  static react: Image = { src: devicon('react'), alt: 'React' };
  static next: Image = {
    src: simpleIcon('nextdotjs', 'white'),
    alt: 'Next',
  };
  static expo: Image = { src: simpleIcon('expo', 'white'), alt: 'Expo' };
  static vite: Image = { src: devicon('vitejs'), alt: 'Vite' };
  static electron: Image = { src: devicon('electron'), alt: 'Electron' };
  static tauri: Image = { src: devicon('tauri'), alt: 'Tauri' };
  static tailwind: Image = {
    src: devicon('tailwindcss'),
    alt: 'Tailwind',
  };
  static shadcn: Image = {
    src: simpleIcon('shadcnui', 'white'),
    alt: 'shadcn',
  };
  static zod: Image = { src: simpleIcon('zod'), alt: 'Zod' };
  static zustand: Image = { src: devicon('zustand'), alt: 'Zustand' };
  static trpc: Image = { src: devicon('trpc'), alt: 'tRPC' };
  static prisma: Image = {
    src: simpleIcon('prisma', 'white'),
    alt: 'Prisma',
  };
  static bun: Image = { src: devicon('bun'), alt: 'Bun' };
  static supabase: Image = { src: devicon('supabase'), alt: 'Supabase' };
  static postgres: Image = {
    src: devicon('postgresql'),
    alt: 'PostgreSQL',
  };
  static docker: Image = { src: devicon('docker'), alt: 'Docker' };
  static ratatui: Image = { src: simpleIcon('ratatui', 'white'), alt: 'Ratatui' };
  static sqlite: Image = { src: devicon('sqlite'), alt: 'SQLite' };

  // Development Environment
  static arch: Image = { src: devicon('archlinux'), alt: 'Arch' };
  static hyprland: Image = { src: simpleIcon('hyprland'), alt: 'Hyprland' };
  static macos: Image = {
    src: simpleIcon('apple', 'white'),
    alt: 'macOS',
  };
  static windows11: Image = { src: devicon('windows11'), alt: 'Windows' };
  static wezterm: Image = { src: simpleIcon('wezterm'), alt: 'WezTerm' };
  static neovim: Image = { src: devicon('neovim'), alt: 'Neovim' };
}

export default ImageStore;
