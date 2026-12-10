import React from 'react';
import { Image, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SvgXml } from 'react-native-svg';

const VAN_IMAGES: Record<string, any> = {
  'v-cargo': require('../../assets/vans/cargo.jpg'),
  'v-large': require('../../assets/vans/large.jpg'),
  'v-luton': require('../../assets/vans/luton.jpg'),
};

const SVG_ICONS: Record<string, string> = {
  'ic-pin': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M8 1C5.24 1 3 3.24 3 6c0 3.87 5 9 5 9s5-5.13 5-9c0-2.76-2.24-5-5-5z" fill="currentColor"/><circle cx="8" cy="6" r="2" fill="white"/></svg>`,
  'ic-map': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><polygon points="1,3 5,1 11,3 15,1 15,13 11,15 5,13 1,15" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><line x1="5" y1="1" x2="5" y2="13" stroke="currentColor" stroke-width="1.2" opacity=".6"/><line x1="11" y1="3" x2="11" y2="15" stroke="currentColor" stroke-width="1.2" opacity=".6"/></svg>`,
  'ic-clock': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.4"/><polyline points="8,4.5 8,8.5 11,10.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'ic-arrow': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 10"><line x1="1" y1="5" x2="13" y2="5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><polyline points="8,1 13,5 8,9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'ic-check': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 10"><polyline points="1,5 5,9 13,1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'ic-x': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12"><line x1="2" y1="2" x2="10" y2="10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="10" y1="2" x2="2" y2="10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  'ic-plus': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12"><line x1="6" y1="1" x2="6" y2="11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="1" y1="6" x2="11" y2="6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  'ic-drag': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 16"><circle cx="3.5" cy="4" r="1.4" fill="currentColor"/><circle cx="8.5" cy="4" r="1.4" fill="currentColor"/><circle cx="3.5" cy="8" r="1.4" fill="currentColor"/><circle cx="8.5" cy="8" r="1.4" fill="currentColor"/><circle cx="3.5" cy="12" r="1.4" fill="currentColor"/><circle cx="8.5" cy="12" r="1.4" fill="currentColor"/></svg>`,
  'ic-chev': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 8"><polyline points="1,1 6,7 11,1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'ic-back': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 20"><polyline points="10,2 2,10 10,18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  
  // VEHICLES
  'v-large': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 32"><rect x="1" y="5" width="50" height="20" rx="3" fill="#B0C4B8"/><path d="M35 5h13a2 2 0 012 2v10H35V5z" fill="#7A9080"/><rect x="3" y="7" width="14" height="10" rx="1.5" fill="#D4E8DC"/><rect x="20" y="7" width="12" height="10" rx="1.5" fill="#D4E8DC"/><rect x="36" y="7" width="10" height="8" rx="1" fill="#D4E8DC" opacity=".6"/><rect x="46" y="12" width="4" height="4" rx="1" fill="white" opacity=".9"/><rect x="1" y="12" width="3" height="4" rx=".8" fill="#E74C3C" opacity=".8"/><rect x="3" y="24" width="48" height="3" rx="1" fill="#7A9080"/><circle cx="12" cy="27.5" r="4.5" fill="#3D5046"/><circle cx="12" cy="27.5" r="2" fill="#B0C4B8"/><circle cx="42" cy="27.5" r="4.5" fill="#3D5046"/><circle cx="42" cy="27.5" r="2" fill="#B0C4B8"/></svg>`,
  'v-cargo': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 54 32"><rect x="2" y="6" width="48" height="19" rx="2.5" fill="#B0C4B8"/><path d="M36 6h11a2 2 0 012 2v10H36V6z" fill="#7A9080"/><rect x="38" y="8" width="9" height="8" rx="1" fill="#D4E8DC" opacity=".7"/><rect x="3" y="7" width="32" height="17" rx="2" fill="#8FA898"/><rect x="22" y="8" x="22" y2="23" stroke="white" opacity=".4"/><rect x="47" y="11" width="4" height="3.5" rx="1" fill="white" opacity=".9"/><rect x="1" y="11" width="3" height="3.5" rx=".8" fill="#E74C3C" opacity=".8"/><rect x="2" y="24" width="48" height="3" rx="1" fill="#7A9080"/><circle cx="11" cy="27.5" r="4.5" fill="#3D5046"/><circle cx="11" cy="27.5" r="2" fill="#B0C4B8"/><circle cx="41" cy="27.5" r="4.5" fill="#3D5046"/><circle cx="41" cy="27.5" r="2" fill="#B0C4B8"/></svg>`,
  'v-luton': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 36"><rect x="2" y="2" width="52" height="24" rx="2" fill="#B0C4B8"/><rect x="30" y="2" width="24" height="6" rx="2" fill="#9AB5A4"/><rect x="32" y="8" width="18" height="10" rx="1.5" fill="#D4E8DC" opacity=".75"/><rect x="3" y="3" width="26" height="22" rx="1.5" fill="#8FA898"/><rect x="48" y="12" width="4" height="3.5" rx="1" fill="white" opacity=".9"/><rect x="2" y="12" width="3" height="3.5" rx=".8" fill="#E74C3C" opacity=".8"/><rect x="3" y="25" width="50" height="3" rx="1" fill="#7A9080"/><circle cx="12" cy="29" r="5" fill="#3D5046"/><circle cx="12" cy="29" r="2.2" fill="#B0C4B8"/><circle cx="43" cy="29" r="5" fill="#3D5046"/><circle cx="43" cy="29" r="2.2" fill="#B0C4B8"/></svg>`,
  'v-drop': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 58 32"><rect x="34" y="8" width="20" height="14" rx="2" fill="#7A9080"/><rect x="36" y="10" width="14" height="8" rx="1.5" fill="#D4E8DC" opacity=".7"/><rect x="2" y="20" width="54" height="3" rx="1" fill="#B0C4B8"/><rect x="2" y="13" width="34" height="8" rx="1" fill="#B0C4B8"/><rect x="3" y="14" width="32" height="2" rx=".5" fill="#9AB5A4"/><rect x="3" y="17" width="32" height="1.5" rx=".5" fill="#9AB5A4"/><rect x="52" y="13" width="3.5" height="3" rx=".8" fill="white" opacity=".9"/><rect x="2" y="13" width="2.5" height="3" rx=".6" fill="#E74C3C" opacity=".8"/><circle cx="11" cy="26" r="5" fill="#3D5046"/><circle cx="11" cy="26" r="2.2" fill="#B0C4B8"/><circle cx="44" cy="26" r="5" fill="#3D5046"/><circle cx="44" cy="26" r="2.2" fill="#B0C4B8"/></svg>`,
  'v-flat': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 62 32"><rect x="38" y="6" width="20" height="16" rx="2.5" fill="#7A9080"/><rect x="40" y="8" width="14" height="9" rx="1.5" fill="#D4E8DC" opacity=".7"/><rect x="50" y="2" width="2" height="6" rx="1" fill="#5A7060"/><rect x="34" y="17" width="8" height="3" rx="1" fill="#5A7060"/><rect x="2" y="16" width="36" height="5" rx="1" fill="#B0C4B8"/><rect x="56" y="11" width="3.5" height="3" rx=".8" fill="white" opacity=".9"/><circle cx="10" cy="26" r="5" fill="#3D5046"/><circle cx="10" cy="26" r="2.2" fill="#B0C4B8"/><circle cx="22" cy="26" r="5" fill="#3D5046"/><circle cx="22" cy="26" r="2.2" fill="#B0C4B8"/><circle cx="47" cy="26" r="5" fill="#3D5046"/><circle cx="47" cy="26" r="2.2" fill="#B0C4B8"/></svg>`,
  'v-tow': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 32"><rect x="28" y="7" width="28" height="16" rx="2.5" fill="#7A9080"/><rect x="30" y="9" width="14" height="9" rx="1.5" fill="#D4E8DC" opacity=".75"/><rect x="2" y="20" width="54" height="3" rx="1" fill="#B0C4B8"/><rect x="4" y="14" width="26" height="7" rx="1" fill="#9AB5A4"/><line x1="22" y1="20" x2="38" y2="8" stroke="#6A8070" stroke-width="3" stroke-linecap="round"/><rect x="35" y="5" width="6" height="4" rx="1" fill="#5A7060"/><circle cx="10" cy="26" r="5" fill="#3D5046"/><circle cx="10" cy="26" r="2.2" fill="#B0C4B8"/><circle cx="44" cy="26" r="5" fill="#3D5046"/><circle cx="44" cy="26" r="2.2" fill="#B0C4B8"/></svg>`,
  
  // CATEGORIES - SINGLE
  'cat-parcel': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="3" y="8" width="26" height="20" rx="2" fill="#B0C4B8"/><rect x="3" y="8" width="26" height="6" rx="2" fill="#7A9080"/><rect x="14" y="8" width="4" height="6" fill="#9AB5A4"/><line x1="16" y1="14" x2="16" y2="28" stroke="white" stroke-width="1.2" opacity=".4"/></svg>`,
  'cat-home': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="4" y="18" width="24" height="10" rx="2" fill="#B0C4B8"/><rect x="4" y="13" width="24" height="7" rx="2" fill="#9AB5A4"/><rect x="2" y="14" width="5" height="12" rx="2" fill="#7A9080"/><rect x="25" y="14" width="5" height="12" rx="2" fill="#7A9080"/></svg>`,
  'cat-food': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><ellipse cx="16" cy="23" rx="13" ry="3" fill="#7A9080"/><path d="M3 22 Q3 10 16 10 Q29 10 29 22Z" fill="#B0C4B8"/><circle cx="16" cy="10" r="2.5" fill="#7A9080"/></svg>`,
  'cat-build': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="4" y="22" width="12" height="5" rx="1" fill="#9AB5A4"/><rect x="17" y="22" width="11" height="5" rx="1" fill="#9AB5A4"/><rect x="4" y="16" width="8" height="5" rx="1" fill="#B0C4B8"/><rect x="13" y="16" width="11" height="5" rx="1" fill="#B0C4B8"/><rect x="4" y="10" width="12" height="5" rx="1" fill="#7A9080"/><rect x="17" y="10" width="11" height="5" rx="1" fill="#7A9080"/></svg>`,
  'cat-elec': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="4" y="7" width="24" height="18" rx="2" fill="#7A9080"/><rect x="10" y="11" width="12" height="10" rx="1.5" fill="#B0C4B8"/><rect x="12" y="13" width="8" height="6" rx="1" fill="#3D5046"/><line x1="4" y1="12" x2="10" y2="12" stroke="#9AB5A4" stroke-width="1.2"/><line x1="22" y1="12" x2="28" y2="12" stroke="#9AB5A4" stroke-width="1.2"/></svg>`,
  'cat-med': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="4" y="10" width="24" height="18" rx="2" fill="#B0C4B8"/><rect x="11" y="6" width="10" height="6" rx="1.5" fill="#7A9080"/><rect x="13" y="15" width="6" height="10" rx=".8" fill="#C0392B"/><rect x="10" y="18" width="12" height="4" rx=".8" fill="#C0392B"/><rect x="14" y="15.5" width="4" height="9" rx=".3" fill="white"/><rect x="11" y="19" width="10" height="2.5" rx=".3" fill="white"/></svg>`,
  'cat-auto': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="10" fill="none" stroke="#7A9080" stroke-width="3"/><circle cx="16" cy="16" r="5" fill="#B0C4B8"/><circle cx="16" cy="16" r="2.5" fill="#3D5046"/><rect x="14.5" y="4" width="3" height="4" rx="1" fill="#7A9080"/><rect x="14.5" y="24" width="3" height="4" rx="1" fill="#7A9080"/></svg>`,

  // CATEGORIES - MULTI (NEW)
  'cat-sched': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="17" r="11" fill="#B0C4B8" opacity=".3"/><circle cx="16" cy="17" r="11" fill="none" stroke="#B0C4B8" stroke-width="2"/><polyline points="16,9 16,17 21,21" fill="none" stroke="#7A9080" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="17" r="2" fill="#7A9080"/><line x1="9" y1="5" x2="11" y2="8" stroke="#9AB5A4" stroke-width="1.5" stroke-linecap="round" opacity=".6"/><line x1="23" y1="5" x2="21" y2="8" stroke="#9AB5A4" stroke-width="1.5" stroke-linecap="round" opacity=".6"/></svg>`,
  'cat-freight': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="13" width="20" height="13" rx="1.5" fill="#B0C4B8"/><rect x="2" y="13" width="20" height="5" rx="1.5" fill="#7A9080"/><line x1="7" y1="13" x2="7" y2="26" stroke="white" stroke-width="1" opacity=".35"/><line x1="12" y1="13" x2="12" y2="26" stroke="white" stroke-width="1" opacity=".35"/><line x1="17" y1="13" x2="17" y2="26" stroke="white" stroke-width="1" opacity=".35"/><rect x="22" y="18" width="8" height="8" rx="1" fill="#7A9080"/><rect x="24" y="10" width="4" height="9" rx="1" fill="#9AB5A4"/><circle cx="6" cy="28" r="2.5" fill="#3D5046"/><circle cx="18" cy="28" r="2.5" fill="#3D5046"/><circle cx="6" cy="28" r="1" fill="#B0C4B8"/><circle cx="18" cy="28" r="1" fill="#B0C4B8"/></svg>`,
  'cat-cold': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="5" y="4" width="22" height="24" rx="2.5" fill="#A8C4D4"/><rect x="5" y="4" width="22" height="8" rx="2" fill="#7A9AB0"/><line x1="16" y1="14" x2="16" y2="24" stroke="white" stroke-width="1.6" stroke-linecap="round" opacity=".75"/><line x1="10" y1="19" x2="22" y2="19" stroke="white" stroke-width="1.6" stroke-linecap="round" opacity=".75"/><line x1="11.5" y1="14" x2="20.5" y2="24" stroke="white" stroke-width="1" stroke-linecap="round" opacity=".4"/><line x1="20.5" y1="14" x2="11.5" y2="24" stroke="white" stroke-width="1" stroke-linecap="round" opacity=".4"/><circle cx="16" cy="8" r="2" fill="white" opacity=".55"/></svg>`,
  'cat-spec': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M16 3 L29 13 L29 29 L3 29 L3 13 Z" fill="#B0C4B8"/><path d="M16 3 L29 13 L3 13 Z" fill="#7A9080"/><rect x="11" y="19" width="10" height="10" rx="1" fill="#5A7060"/><rect x="4" y="16" width="6" height="7" rx="1" fill="#D4EAF5" opacity=".8"/><rect x="22" y="16" width="6" height="7" rx="1" fill="#D4EAF5" opacity=".8"/><circle cx="26" cy="7" r="2.5" fill="#22A862" opacity=".5"/><line x1="24.5" y1="7" x2="27.5" y2="7" stroke="white" stroke-width="1" opacity=".7"/><line x1="26" y1="5.5" x2="26" y2="8.5" stroke="white" stroke-width="1" opacity=".7"/></svg>`,

  // SERVICES - SINGLE
  'si-01': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="4" y="7" width="18" height="20" rx="1.5" fill="#B0C4B8"/><rect x="16" y="7" width="6" height="5" fill="#9AB5A4"/><line x1="7" y1="16" x2="19" y2="16" stroke="white" stroke-width="1" opacity=".6"/><path d="M22 10 L19 18 H22 L19 26" fill="none" stroke="#E74C3C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'si-02': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="3" y="8" width="20" height="16" rx="1.5" fill="#B0C4B8"/><rect x="3" y="8" width="20" height="5" rx="1.5" fill="#7A9080"/><circle cx="24" cy="22" r="5" fill="#E74C3C" opacity=".8"/><path d="M22 20 L22 22 L26 22" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'si-03': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="7" width="22" height="18" rx="2" fill="#B0C4B8"/><rect x="2" y="7" width="22" height="6" rx="2" fill="#7A9080"/><path d="M25 22 L28 18 L31 22" fill="none" stroke="#7A9080" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'si-04': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="5" y="3" width="14" height="19" rx="1.5" fill="#B0C4B8"/><rect x="13" y="3" width="6" height="5" fill="#9AB5A4"/><path d="M21 5 L18 13 H21 L18 22" fill="none" stroke="#E74C3C" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'si-06': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M13 5 L13 13 Q9 17 9 22 L9 28 Q9 29.5 10.5 29.5 L21.5 29.5 Q23 29.5 23 28 L23 22 Q23 17 19 13 L19 5 Z" fill="#7A9080"/><rect x="11" y="3" width="10" height="3" rx="1" fill="#5A7060"/></svg>`,
  'si-07': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="4" y="7" width="24" height="14" rx="1.5" fill="#7A9080"/><rect x="6" y="9" width="20" height="10" rx="1" fill="#3D5046"/></svg>`,
  'si-08': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M11 5 Q9 10 9 15 Q9 24 16 26 Q23 24 23 15 Q23 10 21 5 Z" fill="#B0C4B8"/><path d="M16 8 L14 13 L18 11 L15 18" fill="none" stroke="#E74C3C" stroke-width="1" stroke-linecap="round"/></svg>`,
  'si-09': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="4" y="4" width="24" height="24" rx="1.5" fill="#7A9080"/><rect x="7" y="7" width="18" height="18" rx="1" fill="#B0C4B8"/></svg>`,
  'si-11': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="3" y="10" width="26" height="14" rx="2.5" fill="#B0C4B8"/><circle cx="24" cy="17" r="5" fill="#9AB5A4"/><circle cx="24" cy="17" r="2" fill="#7A9080"/></svg>`,
  'si-12': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="14" width="28" height="5" rx="2.5" fill="#B0C4B8"/><circle cx="16" cy="16.5" r="4" fill="#7A9080"/></svg>`,
  'si-13': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="21" width="12" height="5" rx="1" fill="#9AB5A4"/><rect x="16" y="21" width="14" height="5" rx="1" fill="#9AB5A4"/></svg>`,
  'si-14': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="18" width="28" height="9" rx="2" fill="#B0C4B8"/><rect x="2" y="13" width="28" height="7" rx="2" fill="#9AB5A4"/></svg>`,
  'si-15': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M16 3 L29 14 L29 29 L3 29 L3 14 Z" fill="#B0C4B8"/><path d="M16 3 L29 14 L3 14 Z" fill="#7A9080"/></svg>`,
  'si-16': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="3" y="8" width="26" height="18" rx="1.5" fill="#B0C4B8"/><circle cx="22" cy="22" r="3.5" fill="#9AB5A4"/></svg>`,
  'si-17': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="7" y="4" width="18" height="24" rx="2.5" fill="#B0C4B8"/><circle cx="16" cy="18" r="6.5" fill="#9AB5A4"/><circle cx="16" cy="18" r="4" fill="#7A9080"/></svg>`,
  'si-18': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="4" y="10" width="24" height="12" rx="1.5" fill="#B0C4B8"/><rect x="7" y="6" width="18" height="5" rx="1" fill="#9AB5A4"/></svg>`,
  'si-19': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="4" y="9" width="24" height="18" rx="1.5" fill="#A8C4D4"/><rect x="4" y="9" width="24" height="4" rx="1.5" fill="#7A9AB0"/></svg>`,
  'si-20': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M4 20 Q4 8 16 8 Q28 8 28 20Z" fill="#B0C4B8"/><ellipse cx="16" cy="20" rx="12" ry="2.5" fill="#7A9080"/></svg>`,
  'si-22': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="13" y="11" width="16" height="11" rx="1.5" fill="#7A9080"/><rect x="14" y="12.5" width="8" height="6" rx="1" fill="#D4EAF5" opacity=".75"/><line x1="14" y1="18" x2="22" y2="10" stroke="#5A7060" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  'si-23': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M10 22 L8 29 L24 29 L22 22 Z" fill="#9AB5A4"/><path d="M16 22 L16 15" stroke="#5A7060" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  'si-25': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M3 22 L4.5 18 Q8 13 16 13 Q22 13 25 17 L28 18 L28 26 L3 26 Z" fill="#B0C4B8"/><circle cx="8" cy="26" r="4" fill="#3D5046"/><circle cx="24" cy="26" r="4" fill="#3D5046"/></svg>`,
  'si-26': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="4" y="8" width="24" height="20" rx="1.5" fill="#B0C4B8"/><rect x="6" y="10" width="20" height="9" rx="1" fill="#7A9080"/></svg>`,
  'si-27': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="3" y="11" width="22" height="18" rx="1.5" fill="#B0C4B8"/><rect x="3" y="11" width="22" height="5" rx="1.5" fill="#7A9080"/></svg>`,
  'si-28': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="26" width="28" height="3" rx="1" fill="#7A9080"/><rect x="3" y="20" width="9" height="5.5" rx="1" fill="#9AB5A4"/><rect x="13.5" y="20" width="9" height="5.5" rx="1" fill="#9AB5A4"/></svg>`,
  'si-31': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="14" width="22" height="11" rx="1.5" fill="#B0C4B8"/><path d="M24 17h4l2.5 4v4H24V17z" fill="#7A9080"/></svg>`,
  'si-32': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M2 14 L30 14 L27 9 L5 9 Z" fill="#7A9080"/><path d="M2 14 Q5 17.5 8 14 Q11 17.5 14 14 Q17 17.5 20 14 Q23 17.5 26 14 L30 14 L2 14Z" fill="#B0C4B8"/></svg>`,
  'si-medeq': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="3" y="13" width="26" height="15" rx="2" fill="#B0C4B8"/><rect x="8" y="8" width="6" height="7" rx="1" fill="#9AB5A4"/><rect x="18" y="8" width="6" height="7" rx="1" fill="#9AB5A4"/></svg>`,
  'si-clinsup': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="4" width="28" height="20" rx="2" fill="#B0C4B8"/><rect x="4" y="6" width="24" height="12" rx="1" fill="#7A9080"/></svg>`,
  'si-pharmdb': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="8" width="7" height="15" rx="1.5" fill="#A8C4D4"/><rect x="12" y="6" width="7" height="18" rx="1.5" fill="#B0C4B8"/><rect x="22" y="9" width="7" height="14" rx="1.5" fill="#A8C4D4"/></svg>`,

  // SERVICES - MULTI (NEW)
  'si-std': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="11" width="24" height="13" rx="2" fill="#B0C4B8"/><path d="M26 14h4l2 4.5V24H26V14z" fill="#7A9080"/><circle cx="7" cy="26" r="3" fill="#3D5046"/><circle cx="7" cy="26" r="1.2" fill="#B0C4B8"/><circle cx="22" cy="26" r="3" fill="#3D5046"/><circle cx="22" cy="26" r="1.2" fill="#B0C4B8"/><line x1="7" y1="16" x2="19" y2="16" stroke="white" stroke-width="1.2" stroke-linecap="round" opacity=".5"/><line x1="7" y1="19" x2="15" y2="19" stroke="white" stroke-width="1.2" stroke-linecap="round" opacity=".5"/></svg>`,
  'si-sday': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="12" fill="none" stroke="#B0C4B8" stroke-width="2.5"/><polyline points="16,8 16,16 21,19" fill="none" stroke="#7A9080" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="16" r="1.8" fill="#7A9080"/><path d="M6 6 L10 9" stroke="#E74C3C" stroke-width="1.5" stroke-linecap="round" opacity=".6"/><circle cx="6" cy="5" r="1.5" fill="#E74C3C" opacity=".7"/></svg>`,
  'si-nday': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="6" width="28" height="22" rx="2" fill="#B0C4B8"/><rect x="2" y="6" width="28" height="6" rx="2" fill="#7A9080"/><line x1="8" y1="4" x2="8" y2="9" stroke="#7A9080" stroke-width="2" stroke-linecap="round"/><line x1="16" y1="4" x2="16" y2="9" stroke="#7A9080" stroke-width="2" stroke-linecap="round"/><line x1="24" y1="4" x2="24" y2="9" stroke="#7A9080" stroke-width="2" stroke-linecap="round"/><rect x="6" y="16" width="6" height="5" rx="1" fill="#9AB5A4"/><rect x="14" y="16" width="6" height="5" rx="1" fill="#22A862" opacity=".8"/><rect x="22" y="16" width="4" height="5" rx="1" fill="#D4E2DA"/></svg>`,
  'si-exp': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M4 16 L14 8 L14 12 L28 12 L28 20 L14 20 L14 24 Z" fill="#B0C4B8"/><path d="M4 16 L14 8 L14 12 L22 12 L22 20 L14 20 L14 24 Z" fill="#7A9080"/><line x1="18" y1="14" x2="26" y2="14" stroke="#E74C3C" stroke-width="1.4" stroke-linecap="round" opacity=".8"/><line x1="20" y1="16" x2="28" y2="16" stroke="#E74C3C" stroke-width="1.4" stroke-linecap="round" opacity=".8"/><line x1="18" y1="18" x2="26" y2="18" stroke="#E74C3C" stroke-width="1.4" stroke-linecap="round" opacity=".8"/></svg>`,
  'si-rec': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M26 10A10 10 0 006 16" fill="none" stroke="#B0C4B8" stroke-width="2.5" stroke-linecap="round"/><path d="M6 22A10 10 0 0026 16" fill="none" stroke="#B0C4B8" stroke-width="2.5" stroke-linecap="round"/><polyline points="22,7 26,10 23,14" fill="none" stroke="#7A9080" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="10,25 6,22 9,18" fill="none" stroke="#7A9080" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="16" r="3" fill="#9AB5A4"/></svg>`,
  'si-route': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="5" cy="8" r="3.5" fill="#7A9080"/><circle cx="16" cy="8" r="3.5" fill="#9AB5A4"/><circle cx="27" cy="8" r="3.5" fill="#7A9080"/><line x1="8.5" y1="8" x2="12.5" y2="8" stroke="#B0C4B8" stroke-width="1.8" stroke-linecap="round"/><line x1="19.5" y1="8" x2="23.5" y2="8" stroke="#B0C4B8" stroke-width="1.8" stroke-linecap="round"/><path d="M5 11.5 Q5 22 16 22 Q27 22 27 11.5" fill="none" stroke="#B0C4B8" stroke-width="1.5" stroke-dasharray="3,3"/><rect x="10" y="22" width="12" height="7" rx="1.5" fill="#B0C4B8"/><line x1="13" y1="25.5" x2="19" y2="25.5" stroke="white" stroke-width="1" opacity=".6"/></svg>`,
  'si-pall': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="20" width="28" height="4" rx="1" fill="#9AB5A4"/><rect x="4" y="17" width="5" height="4" rx=".5" fill="#7A9080"/><rect x="11" y="17" width="5" height="4" rx=".5" fill="#7A9080"/><rect x="18" y="17" width="5" height="4" rx=".5" fill="#7A9080"/><rect x="25" y="17" width="5" height="4" rx=".5" fill="#7A9080"/><rect x="3" y="11" width="12" height="7" rx="1" fill="#B0C4B8"/><rect x="17" y="11" width="12" height="7" rx="1" fill="#B0C4B8"/><rect x="6" y="6" width="8" height="6" rx="1" fill="#9AB5A4"/><rect x="18" y="6" width="8" height="6" rx="1" fill="#9AB5A4"/></svg>`,
  'si-b2bp': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="19" width="28" height="4" rx="1" fill="#9AB5A4"/><rect x="3" y="11" width="10" height="9" rx="1" fill="#B0C4B8"/><rect x="19" y="11" width="10" height="9" rx="1" fill="#B0C4B8"/><rect x="11" y="4" width="10" height="8" rx="1" fill="#7A9080"/><line x1="8" y1="11" x2="8" y2="19" stroke="white" stroke-width="1" opacity=".4"/><line x1="24" y1="11" x2="24" y2="19" stroke="white" stroke-width="1" opacity=".4"/><line x1="16" y1="4" x2="16" y2="12" stroke="white" stroke-width="1" opacity=".4"/><line x1="8" y1="11" x2="16" y2="4" stroke="#9AB5A4" stroke-width="1" opacity=".5"/><line x1="24" y1="11" x2="16" y2="4" stroke="#9AB5A4" stroke-width="1" opacity=".5"/><circle cx="6" cy="25" r="3" fill="#3D5046"/><circle cx="26" cy="25" r="3" fill="#3D5046"/><circle cx="6" cy="25" r="1.2" fill="#B0C4B8"/><circle cx="26" cy="25" r="1.2" fill="#B0C4B8"/></svg>`,
  'si-con': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="22" width="28" height="5" rx="1" fill="#9AB5A4"/><rect x="3" y="16" width="8" height="7" rx="1" fill="#B0C4B8"/><rect x="12" y="13" width="8" height="10" rx="1" fill="#B0C4B8"/><rect x="21" y="18" width="8" height="5" rx="1" fill="#B0C4B8"/><line x1="5" y1="16" x2="5" y2="22" stroke="white" stroke-width="1" opacity=".4"/><line x1="16" y1="13" x2="16" y2="22" stroke="white" stroke-width="1" opacity=".4"/><line x1="25" y1="18" x2="25" y2="22" stroke="white" stroke-width="1" opacity=".4"/><path d="M10 9 L12 13" stroke="#7A9080" stroke-width="2" stroke-linecap="round"/><path d="M22 6 L21 13" stroke="#7A9080" stroke-width="2" stroke-linecap="round"/></svg>`,
  'si-ref': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="4" y="3" width="24" height="24" rx="2" fill="#A8C4D4"/><rect x="4" y="3" width="24" height="7" rx="2" fill="#7A9AB0"/><line x1="16" y1="13" x2="16" y2="23" stroke="white" stroke-width="1.6" stroke-linecap="round" opacity=".75"/><line x1="10" y1="18" x2="22" y2="18" stroke="white" stroke-width="1.6" stroke-linecap="round" opacity=".75"/><line x1="11" y1="13" x2="21" y2="23" stroke="white" stroke-width="1" stroke-linecap="round" opacity=".4"/><line x1="21" y1="13" x2="11" y2="23" stroke="white" stroke-width="1" stroke-linecap="round" opacity=".4"/><circle cx="16" cy="6.5" r="2" fill="white" opacity=".5"/><path d="M4 29 Q16 25 28 29" fill="none" stroke="#9AB5A4" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'si-phar': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="3" y="8" width="26" height="18" rx="2" fill="#A8C4D4"/><rect x="3" y="8" width="26" height="5" rx="2" fill="#7A9AB0"/><rect x="12" y="15" width="4" height="8" rx=".5" fill="#E74C3C" opacity=".8"/><rect x="9" y="18" width="10" height="3" rx=".5" fill="#E74C3C" opacity=".8"/><rect x="13" y="15.5" width="2" height="7" rx=".3" fill="white"/><rect x="10" y="18.5" width="8" height="2" rx=".3" fill="white"/><circle cx="24" cy="13" r="1.5" fill="#22A862" opacity=".9"/><path d="M3 28 Q16 24 29 28" fill="none" stroke="#9AB5A4" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'si-flat': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="3" y="10" width="26" height="16" rx="1.5" fill="#B0C4B8"/><rect x="3" y="10" width="26" height="4" rx="1.5" fill="#7A9080"/><line x1="10" y1="14" x2="10" y2="26" stroke="white" stroke-width="1" opacity=".35"/><line x1="16" y1="14" x2="16" y2="26" stroke="white" stroke-width="1" opacity=".35"/><line x1="22" y1="14" x2="22" y2="26" stroke="white" stroke-width="1" opacity=".35"/><rect x="5" y="17" width="4" height="6" rx=".5" fill="#9AB5A4" opacity=".6"/><rect x="12" y="17" width="4" height="6" rx=".5" fill="#9AB5A4" opacity=".6"/><rect x="19" y="17" width="4" height="6" rx=".5" fill="#9AB5A4" opacity=".6"/><circle cx="16" cy="7" r="2.5" fill="#9AB5A4"/></svg>`,
  'si-pick': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="8" cy="8" r="4" fill="none" stroke="#7A9080" stroke-width="2"/><circle cx="24" cy="8" r="4" fill="none" stroke="#9AB5A4" stroke-width="2"/><circle cx="16" cy="24" r="4" fill="#B0C4B8"/><line x1="8" y1="12" x2="13" y2="20" stroke="#B0C4B8" stroke-width="1.5" stroke-linecap="round"/><line x1="24" y1="12" x2="19" y2="20" stroke="#B0C4B8" stroke-width="1.5" stroke-linecap="round"/><circle cx="8" cy="8" r="1.8" fill="#7A9080"/><circle cx="24" cy="8" r="1.8" fill="#9AB5A4"/><line x1="14" y1="24" x2="18" y2="24" stroke="white" stroke-width="1.5" stroke-linecap="round"/><line x1="16" y1="22" x2="16" y2="26" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'si-auc': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="11" y="3" width="3.5" height="14" rx="1.75" fill="#7A9080" transform="rotate(-40 12.75 10)"/><rect x="6" y="16" width="20" height="3" rx="1.5" fill="#B0C4B8"/><circle cx="7" cy="24" r="3" fill="#9AB5A4"/><circle cx="16" cy="26" r="3" fill="#9AB5A4"/><circle cx="25" cy="24" r="3" fill="#9AB5A4"/><line x1="7" y1="19" x2="7" y2="21" stroke="#9AB5A4" stroke-width="1.5" stroke-linecap="round"/><line x1="16" y1="19" x2="16" y2="23" stroke="#9AB5A4" stroke-width="1.5" stroke-linecap="round"/><line x1="25" y1="19" x2="25" y2="21" stroke="#9AB5A4" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'si-recycle': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M16 4l4 6.5H12L16 4z" fill="#7A9080"/><path d="M6.5 23L10 17l3.5 6H6.5z" fill="#9AB5A4"/><path d="M25.5 23h-7l3.5-6 3.5 6z" fill="#7A9080"/><circle cx="16" cy="17" r="9.5" fill="none" stroke="#B0C4B8" stroke-width="2" stroke-dasharray="5 3"/></svg>`,




  // DRIVER TYPES
  'op-courier': `<svg viewBox="0 0 32 32">
  <rect x="2" y="8" width="16" height="14" rx="2" fill="#B0C4B8"/>
  <path d="M18 10h7l5 8v5H18V10z" fill="#7A9080"/>
  <circle cx="7" cy="24" r="3.5" fill="#3D5046"/>
  <circle cx="7" cy="24" r="1.5" fill="#B0C4B8"/>
  <circle cx="23" cy="24" r="3.5" fill="#3D5046"/>
  <circle cx="23" cy="24" r="1.5" fill="#B0C4B8"/>
  <line x1="4" y1="14" x2="14" y2="14" stroke="white" stroke-width="1" opacity=".4" stroke-linecap="round"/>
  <line x1="4" y1="17" x2="10" y2="17" stroke="white" stroke-width="1" opacity=".4" stroke-linecap="round"/>
  </svg>`,

  'op-delivery': `<svg viewBox="0 0 32 32">
  <rect x="1" y="6" width="24" height="18" rx="2" fill="#B0C4B8"/>
  <path d="M25 10h5l3 7v7h-8V10z" fill="#9AB5A4"/>
  <circle cx="7" cy="26" r="3.5" fill="#3D5046"/>
  <circle cx="7" cy="26" r="1.5" fill="#B0C4B8"/>
  <circle cx="22" cy="26" r="3.5" fill="#3D5046"/>
  <circle cx="22" cy="26" r="1.5" fill="#B0C4B8"/>
  <rect x="4" y="10" width="10" height="8" rx="1" fill="#7A9080" opacity=".45"/>
  <rect x="5" y="11" width="3" height="3" rx=".5" fill="white" opacity=".5"/>
  </svg>`,

  'op-manvan': `<svg viewBox="0 0 32 32">
  <rect x="1" y="6" width="28" height="18" rx="2.5" fill="#B0C4B8"/>
  <rect x="3" y="8" width="12" height="8" rx="1" fill="#7A9080" opacity=".5"/>
  <rect x="17" y="8" width="10" height="8" rx="1" fill="#9AB5A4" opacity=".4"/>
  <circle cx="7" cy="27" r="3.5" fill="#3D5046"/>
  <circle cx="7" cy="27" r="1.5" fill="#B0C4B8"/>
  <circle cx="25" cy="27" r="3.5" fill="#3D5046"/>
  <circle cx="25" cy="27" r="1.5" fill="#B0C4B8"/>
  <line x1="4" y1="12" x2="13" y2="12" stroke="white" stroke-width="1" opacity=".35" stroke-linecap="round"/>
  <line x1="4" y1="15" x2="9" y2="15" stroke="white" stroke-width="1" opacity=".35" stroke-linecap="round"/>
  </svg>`,

};

export function BookingIcon({
  name,
  size = 20,
  color = '#111827',
}: {
  name: string;
  size?: number;
  color?: string;
}) {
  if (VAN_IMAGES[name]) {
    return (
      <View
        style={{
          width: '100%',
          aspectRatio: 16 / 9,
          borderRadius: 9,
          overflow: 'hidden',
          backgroundColor: '#EEEEEE',
        }}
      >
        <Image
          source={VAN_IMAGES[name]}
          style={{ width: '100%', height: '100%' }}
          resizeMode="cover"
        />
      </View>
    );
  }

  const xml = SVG_ICONS[name];

  if (xml) {
    const processed = xml.includes('currentColor')
      ? xml.replace(/currentColor/g, color)
      : xml;

    return <SvgXml xml={processed} width={size} height={size} />;
  }
  return <Ionicons name="ellipse-outline" size={size} color={color} />;
}

