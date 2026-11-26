import React from 'react'
import { motion } from 'framer-motion'

/** Simplified equirectangular world map: x = lon + 180, y = 90 - lat. */
const LAND: number[][][] = [
  // North America
  [[-168,66],[-162,70],[-140,70],[-120,72],[-95,72],[-80,73],[-62,66],[-55,52],[-66,45],[-70,42],[-76,35],[-81,31],[-80,25],[-83,29],[-90,30],[-97,27],[-97,21],[-92,18],[-87,21],[-88,16],[-83,10],[-78,8],[-80,7],[-86,12],[-92,14],[-105,20],[-110,24],[-112,30],[-117,32],[-124,40],[-124,48],[-130,55],[-140,60],[-152,58],[-165,60]],
  // Greenland
  [[-55,60],[-44,60],[-20,70],[-18,80],[-40,83],[-65,80],[-72,77],[-55,70]],
  // South America
  [[-80,8],[-72,12],[-62,10],[-50,0],[-35,-5],[-38,-13],[-40,-22],[-48,-28],[-58,-38],[-65,-42],[-68,-52],[-72,-54],[-75,-48],[-73,-38],[-71,-20],[-76,-14],[-81,-5],[-80,0]],
  // Europe
  [[-10,36],[-9,43],[-2,44],[-4,48],[2,51],[8,54],[10,57],[5,58],[5,62],[14,68],[25,71],[40,68],[45,68],[60,70],[60,55],[50,46],[40,45],[30,46],[28,41],[23,37],[20,40],[14,45],[12,44],[16,38],[10,44],[3,43],[0,39],[-6,36]],
  // Great Britain & Ireland
  [[-6,50],[1,51],[2,53],[-2,56],[-3,59],[-6,58],[-5,55],[-3,54],[-5,52]],
  [[-10,52],[-6,52],[-6,55],[-8,55]],
  // Africa
  [[-17,21],[-16,28],[-10,30],[-6,36],[10,37],[11,33],[20,31],[32,31],[34,28],[39,19],[43,12],[51,12],[51,10],[42,-1],[40,-10],[41,-15],[35,-24],[33,-27],[28,-33],[20,-35],[18,-32],[14,-23],[12,-17],[13,-8],[9,-1],[9,4],[4,6],[-4,5],[-8,4],[-13,8],[-17,14]],
  [[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],
  // Asia
  [[26,41],[36,36],[35,32],[39,22],[43,13],[52,16],[57,22],[57,25],[50,30],[48,30],[57,26],[62,25],[67,24],[73,21],[77,8],[80,15],[87,22],[92,22],[98,16],[98,8],[104,1],[104,10],[109,12],[108,21],[117,24],[122,31],[120,37],[122,40],[125,40],[129,35],[130,43],[140,48],[142,54],[135,55],[140,60],[155,60],[163,62],[175,66],[180,68],[180,71],[140,73],[110,77],[100,78],[80,73],[70,73],[60,70],[45,68],[40,68],[60,55],[50,46],[40,45],[30,46],[28,41]],
  [[130,31],[135,34],[140,35],[142,40],[141,45],[145,44],[140,41],[136,36],[131,34]],
  [[95,5],[105,-6],[115,-8],[120,-9],[125,-8],[115,-4],[110,-2],[104,-2],[98,3]],
  [[109,2],[117,7],[119,1],[116,-4],[110,-3]],
  [[131,-1],[141,-3],[150,-10],[141,-9],[135,-4]],
  // Australia & NZ
  [[114,-22],[122,-18],[130,-12],[137,-12],[136,-15],[141,-11],[146,-19],[153,-25],[153,-31],[150,-37],[144,-39],[138,-35],[132,-32],[124,-34],[115,-34],[113,-26]],
  [[166,-46],[174,-41],[178,-38],[173,-35],[172,-41]],
]

export const MARKETS = [
  { name: 'United Kingdom', lon: -1.5, lat: 52.5 },
  { name: 'United States', lon: -77, lat: 39 },
  { name: 'Canada', lon: -79.4, lat: 45.5 },
  { name: 'Australia', lon: 151, lat: -33.9 },
  { name: 'France', lon: 2.35, lat: 47.5 },
  { name: 'Belgium', lon: 4.35, lat: 50.85 },
  { name: 'Switzerland', lon: 7.5, lat: 46.4 },
]
const HUB = { name: 'Nairobi, Kenya', lon: 36.8, lat: -1.3 }

const px = (lon: number) => lon + 180
const py = (lat: number) => 90 - lat

function arc(a: { lon: number; lat: number }, b: { lon: number; lat: number }) {
  const x1 = px(a.lon), y1 = py(a.lat), x2 = px(b.lon), y2 = py(b.lat)
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const lift = Math.min(36, Math.hypot(x2 - x1, y2 - y1) * 0.32)
  return `M${x1} ${y1} Q${mx} ${my - lift} ${x2} ${y2}`
}

export function WorldMap() {
  return (
    <svg viewBox="0 6 360 150" className="h-auto w-full" role="img" aria-label="Map connecting Nairobi, Kenya with the United Kingdom, United States, Canada, Australia, France, Belgium and Switzerland">
      <defs>
        <pattern id="sl-dots" width="2.4" height="2.4" patternUnits="userSpaceOnUse">
          <circle cx="1.2" cy="1.2" r="0.55" fill="#2C5784" />
        </pattern>
      </defs>
      {LAND.map((poly, i) => (
        <polygon key={i} points={poly.map(([lon, lat]) => `${px(lon)},${py(lat)}`).join(' ')} fill="url(#sl-dots)" />
      ))}

      {MARKETS.map((m, i) => (
        <motion.path
          key={m.name}
          d={arc(HUB, m)}
          fill="none"
          stroke={i % 2 ? '#11B8B0' : '#D6A64B'}
          strokeWidth="0.55"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.9 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 + i * 0.06, ease: [0.23, 1, 0.32, 1] }}
        />
      ))}

      {MARKETS.map((m) => (
        <g key={m.name}>
          <circle cx={px(m.lon)} cy={py(m.lat)} r="1.3" fill="#11B8B0" />
          <circle cx={px(m.lon)} cy={py(m.lat)} r="2.6" fill="none" stroke="#11B8B0" strokeOpacity="0.4" strokeWidth="0.4" />
        </g>
      ))}

      <circle cx={px(HUB.lon)} cy={py(HUB.lat)} r="2.2" fill="#D6A64B" />
      <circle cx={px(HUB.lon)} cy={py(HUB.lat)} r="4.4" fill="none" stroke="#D6A64B" strokeOpacity="0.5" strokeWidth="0.5" />
      <text x={px(HUB.lon) + 6} y={py(HUB.lat) + 1.6} fontSize="4.6" fontWeight="700" fill="#FFFFFF" fontFamily="Manrope, sans-serif">Nairobi HQ</text>
      <text x={px(-77) - 4} y={py(39) + 7} fontSize="3.6" fill="#B9C6D6" fontFamily="Inter, sans-serif" textAnchor="middle">United States</text>
      <text x={px(-79.4) - 4} y={py(45.5) - 4} fontSize="3.6" fill="#B9C6D6" fontFamily="Inter, sans-serif" textAnchor="middle">Canada</text>
      <text x={px(151)} y={py(-33.9) + 7} fontSize="3.6" fill="#B9C6D6" fontFamily="Inter, sans-serif" textAnchor="middle">Australia</text>
      <text x={px(-1.5) - 5} y={py(52.5) - 4.5} fontSize="3.6" fill="#B9C6D6" fontFamily="Inter, sans-serif" textAnchor="end">UK</text>
      <text x={px(7.5) + 4} y={py(46.4) + 6} fontSize="3.6" fill="#B9C6D6" fontFamily="Inter, sans-serif">FR · BE · CH</text>
    </svg>
  )
}
