import type { Config } from "tailwindcss";
const config: Config = { content:["./src/**/*.{js,ts,jsx,tsx,mdx}"], theme:{extend:{colors:{exchange:{bg:"#0B0E11",panel:"#181A20",card:"#1E2329",line:"#2B3139",yellow:"#F0B90B",green:"#0ECB81",red:"#F6465D"}}}}, plugins:[] };
export default config;
