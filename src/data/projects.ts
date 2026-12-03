// Tarjetas de proyectos destacados. Edita aquí las cifras reales de tu carpeta.
// Deja un campo en null para ocultarlo: nunca se muestra una cifra que no hayas escrito.
export type ProjectCard = {
  brand: string;
  platform: string;
  period: string | null;
  budget: string | null;
  ctr: string | null;
  results: string[];
};

export const DRIVE_FOLDER = "https://drive.google.com/drive/folders/1gh0_mbXbwJJ3gHVSLXVtmOq8nSPP53qu";

export const projectCards: ProjectCard[] = [
  { brand: "3 Brothers Construction", platform: "Meta Ads", period: "Ene – May 2026", budget: null, ctr: null, results: [] },
  { brand: "MH Home Solutions", platform: "Meta Ads", period: "Ene – May 2026", budget: null, ctr: null, results: [] },
  { brand: "Ideal Garden", platform: "Meta Ads", period: "Ene – May 2026", budget: null, ctr: null, results: [] },
  { brand: "Grupo Prosein", platform: "Google Ads · SEO", period: null, budget: null, ctr: null, results: [] },
];

// Portafolio AI: reels e imágenes para clientes. Pega el enlace cuando lo tengas.
export const AI_PORTFOLIO_URL: string | null = "https://drive.google.com/drive/folders/19TibO_UoGbkWQPN1D0Ai_RG0CsBsB-1E?usp=sharing";
