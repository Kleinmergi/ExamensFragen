import type {Config} from 'tailwindcss';
export default {darkMode:'class',content:['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],theme:{extend:{colors:{brand:{50:'#eff6ff',500:'#2563eb',700:'#1d4ed8'}}}},plugins:[require('@tailwindcss/typography')]} satisfies Config;
