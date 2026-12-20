export type Scene3DType = 'shop' | 'chart' | 'coins' | 'factory';

export interface PaisaDecodeScene {
  id: string;
  durationInFrames: number;
  sceneType: Scene3DType;
  imagePath: string;
  headline: string;
  subtext: string;
  metricLabel?: string;
  metricValue?: string;
  accentColor: string;
}

export const PAISA_DECODE_FPS = 30;

/**
 * 1-Minute (1800 frames @ 30fps) Paisa Decode Style Script:
 * "Cloud Kitchen Business Model: Bina Dukaan Ke Crorepati?"
 */
export const PAISA_DECODE_SCENES: PaisaDecodeScene[] = [
  {
    id: 'hook',
    durationInFrames: 300,
    sceneType: 'shop',
    imagePath: 'images/paisa-decode/scene1_kitchen.jpg',
    headline: 'BINA DUKAAN KE ₹10 LAKH?',
    subtext:
      'Aaj kal bade restaurants se zyada paisa ek chhota sa Cloud Kitchen kama raha hai — bina kisi prime location ke.',
    metricLabel: 'SETUP COST',
    metricValue: '₹2.5 LAKHS',
    accentColor: '#f59e0b',
  },
  {
    id: 'cost-cut',
    durationInFrames: 300,
    sceneType: 'chart',
    imagePath: 'images/paisa-decode/scene2_cost.jpg',
    headline: 'RENT AUR STAFF KI BACHHAT',
    subtext:
      'Normal restaurant mein 40% paisa rent aur interior mein jata hai. Cloud kitchen mein ye kharcha seedha zero ho jata hai.',
    metricLabel: 'FIXED COST SAVED',
    metricValue: '65% LESS',
    accentColor: '#10b981',
  },
  {
    id: 'unit-economics',
    durationInFrames: 300,
    sceneType: 'coins',
    imagePath: 'images/paisa-decode/scene3_margin.jpg',
    headline: 'EK ORDER KA ASLI HISAB',
    subtext:
      '₹300 ke order mein ₹90 food cost, ₹65 aggregator commission — aur ₹145 seedha aapka gross margin.',
    metricLabel: 'GROSS MARGIN',
    metricValue: '48%',
    accentColor: '#eab308',
  },
  {
    id: 'multi-brand',
    durationInFrames: 300,
    sceneType: 'factory',
    imagePath: 'images/paisa-decode/scene4_brands.jpg',
    headline: 'EK KITCHEN, 4 BRANDS',
    subtext:
      'Asli game tab shuru hota hai jab ek hi kitchen se Biryani, Burger, aur Momos — 3 alag brands Zomato/Swiggy par chalte hain.',
    metricLabel: 'DAILY ORDERS',
    metricValue: '120+ ORDERS',
    accentColor: '#38bdf8',
  },
  {
    id: 'monthly-profit',
    durationInFrames: 300,
    sceneType: 'chart',
    imagePath: 'images/paisa-decode/scene5_profit.jpg',
    headline: 'MAHINE KA NET PROFIT',
    subtext:
      '120 orders roz ke hisaab se ₹10.8 Lakh monthly revenue — aur sab kharche nikal kar ₹2.8 Lakh pure net profit.',
    metricLabel: 'NET PROFIT / MO',
    metricValue: '₹2.8 LAKHS',
    accentColor: '#22c55e',
  },
  {
    id: 'takeaway',
    durationInFrames: 300,
    sceneType: 'coins',
    imagePath: 'images/paisa-decode/scene6_secret.jpg',
    headline: 'THE REAL SECRET',
    subtext:
      'Cloud kitchen mein game khane ka nahi, packaging, repeat orders aur high-margin menu design ka hai.',
    metricLabel: 'YEARLY PROFIT',
    metricValue: '₹33.6 LAKHS',
    accentColor: '#f59e0b',
  },
];

export const PAISA_DECODE_TOTAL_FRAMES = PAISA_DECODE_SCENES.reduce(
  (acc, scene) => acc + scene.durationInFrames,
  0
);
