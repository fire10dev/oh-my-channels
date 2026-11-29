// The Petty Ghost thumbnail: episode keyframe + Mano face always top-right (brand slot) + ≤3 words + optional stamp.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {loadFont as loadBebas} from '@remotion/google-fonts/BebasNeue';
const BEBAS = loadBebas().fontFamily;

export type ThumbProps = {img: string; line1: string; stamp?: string; mano?: boolean; focusX?: number};

export const PettyThumb: React.FC<ThumbProps> = ({img, line1, stamp, mano = true, focusX = 50}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${focusX}% 50%`, filter: 'contrast(1.12) saturate(1.15) brightness(1.05)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 55%)'}} />
    {mano && (
      <div style={{position: 'absolute', right: -20, top: -30, width: 360, height: 360, borderRadius: '50%', overflow: 'hidden', border: '8px solid #f3e6c8', boxShadow: '0 10px 30px rgba(0,0,0,0.7)'}}>
        <Img src={staticFile('pg/mano.png')} style={{position: 'absolute', width: 1344 * 0.5, height: 1792 * 0.5, left: -190, top: -40}} />
      </div>
    )}
    <div style={{position: 'absolute', left: 50, bottom: 46, fontFamily: BEBAS, fontSize: 190, lineHeight: 0.9, color: '#fff3d6', letterSpacing: 4,
      WebkitTextStroke: '5px #000', textShadow: '0 10px 30px rgba(0,0,0,0.9)', maxWidth: 820}}>{line1}</div>
    {stamp && (
      <div style={{position: 'absolute', right: 70, bottom: 70, transform: 'rotate(-12deg)', border: '10px solid #d42a32', color: '#d42a32', padding: '0 26px',
        borderRadius: 12, fontFamily: BEBAS, fontSize: 120, letterSpacing: 8, background: 'rgba(255,245,235,0.85)'}}>{stamp}</div>
    )}
  </AbsoluteFill>
);
