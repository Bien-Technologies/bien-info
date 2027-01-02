import { trialSummary, vitalisFree } from '@/data/trials';

export const PRODUCTS = {
  elevate: {
    name: 'Bien Elevate', category: 'BusinessApplication', url: 'https://bienelevate.com/',
    description: 'AI conversation practice and coaching for enterprise teams. ' + trialSummary,
    compare: ['yoodli-alternative', 'second-nature-alternative', 'ai-roleplay-tools'],
  },
  vitalis: {
    name: 'Bien Vitalis', category: 'DeveloperApplication', url: 'https://www.bienvitalis.com/',
    description: 'Uptime monitoring, on-call alerts, incident management and public status updates. Status pages and on-call are on paid plans. ' + vitalisFree,
    compare: ['uptimerobot-alternative', 'better-stack-alternative', 'uptime-monitoring-tools'],
  },
};

export const LABELS: Record<string, string> = {
  'yoodli-alternative': 'Bien Elevate and Yoodli',
  'second-nature-alternative': 'Bien Elevate and Second Nature',
  'ai-roleplay-tools': 'AI roleplay tools in India and worldwide',
  'uptimerobot-alternative': 'Bien Vitalis and UptimeRobot',
  'better-stack-alternative': 'Bien Vitalis and Better Stack',
  'uptime-monitoring-tools': 'Uptime monitoring tools in India and worldwide',
};

