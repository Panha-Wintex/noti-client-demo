<template>
  <svg width="200" height="80" viewBox="0 0 200 80" xmlns="http://www.w3.org/2000/svg" >
    <defs>
      <polygon id="plane" points="-10,-10 10,0 -10,10 -4,0" fill="rgba(var(--primary-300))" />

      <path id="straightPath" fill="none" stroke="none" d="M20 40 L180 40" />
    </defs>
    
    <g>
      <animateMotion dur="0.5s" repeatCount="indefinite" rotate="auto">
        <mpath href="#straightPath" />
      </animateMotion>

      
      <use href="#plane" x="0" y="0" />
      
      <circle cx="-15" cy="0" r="3" fill="rgba(var(--primary-300), 0.7)" opacity="0">
        <animate attributeName="opacity" values="0;1;0" dur="1.2s" repeatCount="indefinite" />
        <animate attributeName="cx" values="-15;-30;-15" dur="1.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="-20" cy="2" r="2.5" fill="rgba(var(--primary-300), 0.6)" opacity="0">
        <animate attributeName="opacity" values="0;0.7;0" dur="1.2s" repeatCount="indefinite" begin="0.4s" />
        <animate attributeName="cx" values="-20;-35;-20" dur="1.2s" repeatCount="indefinite" begin="0.4s" />
      </circle>
      <circle cx="-25" cy="-2" r="2" fill="rgba(var(--primary-300), 0.5)" opacity="0">
        <animate attributeName="opacity" values="0;0.6;0" dur="1.2s" repeatCount="indefinite" begin="0.8s" />
        <animate attributeName="cx" values="-25;-40;-25" dur="1.2s" repeatCount="indefinite" begin="0.8s" />
      </circle>
    </g>
  </svg>
</template>
