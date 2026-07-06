import { useState } from 'react'
import styles from './Exhibition.module.css'

const BRIEFS = [
  {
    id: 1,
    topic: "The British Industrial Revolution",
    question: "As industry reorganised how people worked, who gained control and who lost it?",
    nodes: [
      { num: 1, title: 'Steam Engine',      year: '1765',      type: 'Artefact', icon: 'artefact' },
      { num: 2, title: 'Trade Unions',      year: '1824',      type: 'Concept',  icon: 'concept'  },
      { num: 3, title: 'Friedrich Engels',  year: '1820–1895', type: 'Person',   icon: 'person'   },
      { num: 4, title: 'Urbanisation',      year: '1750s–',    type: 'Concept',  icon: 'concept'  },
      { num: 5, title: 'The Luddite Riots', year: '1811–1816', type: 'Event',    icon: 'event'    },
    ]
  },
  {
    id: 2,
    topic: "The French Revolution",
    question: "When people lose faith in the institutions meant to represent them, what comes next?",
    nodes: [
      { num: 1, title: 'Storming of the Bastille', year: '1789',      type: 'Event',    icon: 'event'    },
      { num: 2, title: 'The Social Contract',      year: '1762',      type: 'Artefact', icon: 'artefact' },
      { num: 3, title: 'The Guillotine',            year: '1792',      type: 'Artefact', icon: 'artefact' },
      { num: 4, title: 'Secular State',             year: '1790s',     type: 'Concept',  icon: 'concept'  },
      { num: 5, title: 'Louis XVI',                 year: '1754–1793', type: 'Person',   icon: 'person'   },
    ]
  },
  {
    id: 3,
    topic: "The Enlightenment",
    question: "If reason could explain the natural world, what did that mean for God, kings, and tradition?",
    nodes: [
      { num: 1, title: 'Rationalism',             year: '1600s–1700s', type: 'Concept',  icon: 'concept'  },
      { num: 2, title: 'Voltaire',                year: '1694–1778',   type: 'Person',   icon: 'person'   },
      { num: 3, title: 'The Encyclopédie',        year: '1751',        type: 'Artefact', icon: 'artefact' },
      { num: 4, title: 'The American Revolution', year: '1765–1783',   type: 'Event',    icon: 'event'    },
      { num: 5, title: 'Sir Isaac Newton',        year: '1643–1727',   type: 'Person',   icon: 'person'   },
    ]
  },
  {
    id: 4,
    topic: "The Interwar Years",
    question: "When does a society start accepting political ideas it would once have rejected?",
    nodes: [
      { num: 1, title: 'Treaty of Versailles',  year: '1919',        type: 'Artefact', icon: 'artefact' },
      { num: 2, title: 'The Wall Street Crash', year: '1929',        type: 'Event',    icon: 'event'    },
      { num: 3, title: 'Appeasement',           year: '1930s',       type: 'Concept',  icon: 'concept'  },
      { num: 4, title: 'League of Nations',     year: '1920',        type: 'Artefact', icon: 'artefact' },
      { num: 5, title: 'Authoritarianism',      year: '1920s–1930s', type: 'Concept',  icon: 'concept'  },
    ]
  },
  {
    id: 5,
    topic: "The Interwar Years",
    question: "How did states use everyday culture — sport, design, fear — to reshape what people believed?",
    nodes: [
      { num: 1, title: 'Olympic Games Berlin', year: '1936',        type: 'Event',    icon: 'event'    },
      { num: 2, title: 'Volkswagen Beetle',    year: '1938',        type: 'Artefact', icon: 'artefact' },
      { num: 3, title: 'Totalitarian State',   year: '1930s',       type: 'Concept',  icon: 'concept'  },
      { num: 4, title: 'The Gestapo',          year: '1933',        type: 'Artefact', icon: 'artefact' },
      { num: 5, title: 'The Depression',       year: '1929–1939',   type: 'Event',    icon: 'event'    },
    ]
  },
  {
    id: 6,
    topic: "World War One",
    question: "Could the First World War have been stopped — or was the system already set up to explode?",
    nodes: [
      { num: 1, title: 'The Alliances',              year: '1879–1907',  type: 'Concept',  icon: 'concept'  },
      { num: 2, title: 'Archduke Franz Ferdinand',   year: '1863–1914',  type: 'Person',   icon: 'person'   },
      { num: 3, title: 'The Arms Race',              year: '1890s–1914', type: 'Event',    icon: 'event'    },
      { num: 4, title: 'The July Crisis',            year: '1914',       type: 'Event',    icon: 'event'    },
      { num: 5, title: 'HMS Dreadnought',            year: '1906',       type: 'Artefact', icon: 'artefact' },
    ]
  },
  {
    id: 7,
    topic: "World War Two",
    question: "When total war reached the home front, how did ordinary civilian life become part of the war effort?",
    nodes: [
      { num: 1, title: 'Rosie the Riveter',  year: '1943',       type: 'Artefact', icon: 'artefact' },
      { num: 2, title: 'Total War',          year: '1939–1945',  type: 'Concept',  icon: 'concept'  },
      { num: 3, title: 'Rationing Coupons',  year: '1940',       type: 'Artefact', icon: 'artefact' },
      { num: 4, title: 'Propaganda Posters', year: '1939–1945',  type: 'Artefact', icon: 'artefact' },
      { num: 5, title: '"Dig for Victory"',  year: '1939',       type: 'Event',    icon: 'event'    },
    ]
  },
  {
    id: 8,
    topic: "The Cold War",
    question: "When two superpowers can't go to war directly, how does the conflict play out?",
    nodes: [
      { num: 1, title: 'Sputnik',                year: '1957',       type: 'Artefact', icon: 'artefact' },
      { num: 2, title: 'Cuban Missile Crisis',   year: '1962',       type: 'Event',    icon: 'event'    },
      { num: 3, title: 'Containment',            year: '1947',       type: 'Concept',  icon: 'concept'  },
      { num: 4, title: 'John F. Kennedy',        year: '1917–1963',  type: 'Person',   icon: 'person'   },
      { num: 5, title: 'The Berlin Wall',        year: '1961–1989',  type: 'Artefact', icon: 'artefact' },
    ]
  },
]

const NodeIcon = ({ type }) => {
  if (type === 'person') return (
    <svg width="28" height="44" viewBox="0 0 28 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M28 25.7102V26.6698C25.0351 28.4298 22.982 31.6219 20.4119 33.7484C19.6725 34.3608 18.8254 34.4211 18.3396 35.3035L9.83984 35.3204C9.38997 35.3373 9.42347 34.7996 9.11238 34.6164C6.43227 33.0227 4.85292 30.8191 2.61311 28.7046C2.05555 28.179 0.057431 26.9036 0 26.3081C0.349372 23.8634 1.10794 21.8647 3.55833 21.0353C4.52987 20.7074 6.10204 20.6761 6.86779 20.3048C7.51867 19.9889 8.428 18.3302 9.14588 18.2675C10.1294 18.1783 13.0679 21.327 13.8911 21.4114C14.9201 21.5151 17.7486 17.9516 19.0456 18.3157C19.6007 18.4724 20.5029 19.9648 21.1322 20.2999C21.9913 20.758 23.5563 20.7098 24.6211 21.0907C26.8945 21.9033 27.2869 23.6199 27.9952 25.7126L28 25.7102Z" fill="#E7E7E7"/>
      <path d="M19.6958 43.2105H8.3053C7.98225 42.2292 7.78124 40.474 8.42495 39.6133H19.5785C20.2198 40.474 20.0212 42.2292 19.6982 43.2105H19.6958Z" fill="#E7E7E7"/>
      <path d="M18.0982 1.9139C18.4116 2.11401 18.9716 1.95006 19.4526 2.34546C20.8261 3.4738 20.2112 6.39592 20.3906 7.86662C20.4409 8.28613 20.7855 8.17523 20.9195 8.53929C21.2521 9.43135 20.9793 11.4566 20.2901 12.0545C19.9168 12.38 19.4191 12.2016 19.2611 12.3294C19.1439 12.4234 18.9166 14.1424 18.761 14.5836C17.9115 16.9753 15.8464 18.2483 13.9153 19.7046L10.4216 16.985C10.0602 16.4714 9.44763 12.9152 9.2179 12.568C9.11979 12.421 8.37798 12.3896 8.07886 12.1606C7.30114 11.5675 6.8393 9.51815 7.15517 8.60438C7.26764 8.27649 7.77256 8.3006 7.83717 8.04986C8.22243 6.55263 7.30114 4.94692 8.43541 3.19413C10.2038 0.452838 14.4824 -1.09019 17.3133 0.906103C17.7464 1.2123 17.9402 1.81263 18.0982 1.91148V1.9139Z" fill="#E7E7E7"/>
      <path d="M9.25586 38.906L9.73206 36.2708L18.1361 36.2539L18.7487 38.906H9.25586Z" fill="#E7E7E7"/>
    </svg>
  )
  if (type === 'event') return (
    <svg width="39" height="34" viewBox="0 0 39 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24.6774 0.670179C25.741 0.882352 27.5299 2.91346 27.2187 4.04726C26.9926 4.86943 23.8333 6.75688 23.2489 7.87963C22.8257 8.68854 22.8078 10.1472 22.772 11.0556C21.9077 11.281 22.6623 9.52176 21.7689 9.73172C21.198 9.86654 19.8881 13.7077 19.8523 14.4769C19.7874 15.8162 20.5755 17.087 20.533 17.7788C20.4613 18.9303 18.2917 21.8256 18.5201 23.4323H14.042L14.604 24.0932L18.9634 23.9804C20.4748 22.4356 21.6413 20.4111 22.3735 18.3932C24.4289 18.1987 26.1709 17.2174 27.7001 15.9179V26.858C27.7001 26.9265 28.0069 27.1719 27.924 27.4106H13.7062C12.9964 28.383 13.6054 29.6494 13.2002 30.8871C12.1545 34.0719 7.62947 33.7581 6.74953 30.5202L6.65326 3.65165C6.5122 2.4206 5.88527 1.55202 5.08594 0.667969H24.6774V0.670179ZM18.9679 7.07956H9.56399V7.52159H18.9679V7.07956ZM13.5942 9.73172H9.67594L9.34457 10.0632L9.67594 10.3948H13.5942V9.73172ZM17.6245 12.6049H9.34009V13.0469H17.6245V12.6049ZM9.67594 15.257L9.34457 15.5886L9.67594 15.9201H13.9301L14.2615 15.5886L13.9301 15.257H9.67594ZM15.6094 21.2244L15.2735 20.5614H9.67594L9.34457 20.8929L9.67594 21.2244H15.6094ZM12.9225 23.4345H9.67594C9.63788 23.4345 9.32441 23.7329 9.34009 23.8744C9.46547 24.0445 13.1554 24.5816 12.9225 23.4345Z" fill="#E7E7E7"/>
      <path d="M38.4432 0.0171146L35.9422 3.62405L34.0727 7.52493L29.7133 9.41018C30.2014 9.75275 30.8955 9.73506 31.4597 9.90082C31.762 9.98923 32.0486 9.82789 31.9501 10.292C30.4656 12.2635 28.3206 12.7563 26.1331 13.6138C26.0301 14.1708 26.5495 13.8835 26.9078 13.9454C27.4675 14.0426 28.0161 14.2106 28.5938 14.1642C27.1473 15.7975 25.0471 17.5678 22.7745 17.5899C24.9441 13.2735 27.6735 9.33061 30.9403 5.75904C31.2672 5.40321 32.9352 4.486 31.8448 4.21858C28.8826 6.8862 26.4286 10.0312 24.3844 13.4304C22.629 16.35 21.4602 19.6342 19.4182 22.3394C19.3936 21.0775 21.1445 18.748 21.205 17.791C21.2408 17.2274 20.6564 16.4892 20.5557 15.7997C20.334 14.2769 20.7236 12.1529 21.8767 11.0678C22.0379 11.7595 22.067 12.7232 22.367 13.3486C22.4879 13.6006 22.6805 13.8879 22.891 13.5033C23.3074 12.7386 23.2246 10.0931 23.5022 9.0234C23.847 7.70395 26.4443 5.58886 27.5952 4.66502C30.6514 2.20515 34.3167 -0.22821 38.4432 0.0171146Z" fill="#E7E7E7"/>
      <path d="M32.4012 28.082C32.5311 29.7153 32.3945 31.2713 31.0399 32.3741C30.8205 32.5531 29.7838 33.1653 29.6025 33.1653H12.25C13.7725 31.7398 14.2763 30.1662 14.0412 28.082H32.4012Z" fill="#E7E7E7"/>
      <path d="M5.97974 6.86803H0.158266C-0.267149 4.6579 0.00601216 0.876361 2.98392 0.68629C4.15269 0.611145 5.9775 2.12288 5.9775 3.22131V6.86803H5.97974Z" fill="#E7E7E7"/>
    </svg>
  )
  if (type === 'artefact') return (
    <svg width="28" height="42" viewBox="0 0 28 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21.6123 0C22.3432 1.49187 20.4532 1.93302 19.4748 2.02927C17.9502 2.17765 7.81666 2.17765 7.0701 1.80869C6.42963 1.49187 6.22531 0.681769 6.28818 0H21.6123Z" fill="#E7E7E7"/>
      <path d="M23.9721 19.6445C24.1529 24.7177 22.6873 28.5156 19.9761 32.6142C19.4849 33.3521 18.8051 33.8213 18.3061 34.5191C17.5478 35.5819 18.2511 36.6848 16.3336 36.9174C15.5085 37.0176 11.0291 37.0096 10.5969 36.7128C10.0625 34.479 8.23934 33.1676 7.14701 31.4111C4.9977 27.9541 3.79141 23.7793 4.34151 19.6646L23.9761 19.6485L23.9721 19.6445Z" fill="#E7E7E7"/>
      <path d="M18.8618 3.60547C18.1545 5.77109 17.6595 8.67463 18.1585 10.9405C18.5828 12.8575 22.8932 15.4763 23.184 18.0429H5.10938C5.408 15.0792 8.68501 13.7959 9.72233 10.9205C10.685 8.25353 9.71055 6.17213 9.03864 3.60547H18.8618Z" fill="#E7E7E7"/>
      <path d="M25.5328 17.6428C24.6448 17.8594 24.8963 17.4984 24.6369 17.1455C22.2558 13.881 27.1202 9.40942 25.1752 5.48323C24.3069 4.54079 22.4601 4.52074 22.079 5.89631C21.5249 7.8975 22.6487 8.71161 19.6468 9.62599C18.7194 5.56745 21.9847 0.0611615 26.2322 3.10105C30.0829 5.8562 26.5976 13.9652 25.5328 17.6468V17.6428Z" fill="#E7E7E7"/>
      <path d="M8.24936 9.6197C8.17077 9.72798 6.214 8.28824 6.08826 8.01954C5.36528 6.46351 6.3083 3.35143 2.72088 5.47694C1.09417 8.08371 4.31616 12.836 4.28473 15.0418C4.27687 15.5832 3.34171 17.6766 2.75625 18.0375C1.90752 15.1501 0.31617 11.9979 0.0489802 8.97001C-0.8076 -0.743199 9.87608 0.82086 8.24936 9.6197Z" fill="#E7E7E7"/>
      <path d="M20.4334 38.4962V40.9024C16.1858 41.6644 11.9579 40.9666 7.70255 40.9425L7.4668 38.4922H20.4334V38.4962Z" fill="#E7E7E7"/>
    </svg>
  )
  if (type === 'concept') return (
    <svg width="34" height="42" viewBox="0 0 34 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g clipPath="url(#clip0_737_477)">
        <path d="M21.9979 30.5693H18.3732V25.7821C23.0581 26.6324 21.5063 19.0914 18.2553 21.4485C17.1702 22.235 17.4964 23.5754 17.4715 24.7426C17.433 25.0435 16.4045 24.909 16.3682 24.4964C16.4838 23.0648 16.3546 20.8968 14.429 20.9971C11.4341 21.1544 11.9868 26.8102 15.6569 25.7821V30.5693H12.1454L11.8396 30.1932C11.7875 24.2889 6.51121 23.0397 7.05039 16.5541C8.13328 3.58302 28.5428 5.19472 26.7486 19.0526C26.1414 23.735 21.5085 25.5975 21.9979 30.5693Z" fill="#E7E7E7"/>
        <path d="M21.9962 31.4805C21.858 32.1758 22.3474 34.6309 21.6247 34.868L12.0146 34.7996C11.6884 34.5717 11.5932 31.8589 12.1415 31.4805H21.9962Z" fill="#E7E7E7"/>
        <path d="M21.9962 35.8125C21.858 36.5078 22.3474 38.963 21.6247 39.2L12.0146 39.1316C11.6884 38.9037 11.5932 36.1909 12.1415 35.8125H21.9962Z" fill="#E7E7E7"/>
        <path d="M19.2803 40.1438C18.9201 41.9014 16.9695 42.526 15.5423 41.5116C15.3112 41.3474 14.5251 40.4424 14.5273 40.2555C14.5364 39.7015 15.0597 40.1438 15.0892 40.1438H19.2803Z" fill="#E7E7E7"/>
        <path d="M15.657 24.8721L13.6 24.4914C12.6394 20.7574 16.3865 21.3296 15.657 24.8721Z" fill="#E7E7E7"/>
        <path d="M18.3734 24.8751L18.5818 22.2922C20.2537 21.2003 20.7838 22.9351 20.299 24.4191C19.9864 25.0688 18.9624 24.8591 18.3711 24.8751H18.3734Z" fill="#E7E7E7"/>
        <path d="M17.4672 25.7835V30.5708H16.561C16.5791 28.9636 16.1781 27.3975 16.3322 25.7812H17.4672V25.7835Z" fill="#E7E7E7"/>
        <path d="M16.5625 0.023149C16.8253 -0.0680364 17.4687 0.123453 17.4687 0.365094V4.46844L17.1266 4.8081L16.5625 4.46844V0.023149Z" fill="#E7E7E7"/>
        <path d="M0.023005 16.6641H4.44065L4.7782 17.2317L4.44065 17.5759H0.362824C0.122685 17.5759 -0.0676133 16.9285 0.023005 16.6641Z" fill="#E7E7E7"/>
        <path d="M33.7766 17.5759H29.5855C29.3453 17.5759 29.155 16.9285 29.2457 16.6641H33.6633L33.9986 17.006L33.7766 17.5759Z" fill="#E7E7E7"/>
        <path d="M27.7846 23.0506C28.1154 22.9617 30.7206 24.505 31.219 24.8264C32.1297 25.4145 31.6585 25.9639 30.8226 25.6858C30.5167 25.5832 27.481 23.8097 27.4357 23.6159C27.37 23.413 27.6464 23.087 27.7846 23.0506Z" fill="#E7E7E7"/>
        <path d="M31.7377 8.45956C32.1409 8.95197 28.9761 10.6731 28.5728 10.8577C28.1175 11.0675 27.8297 11.439 27.4356 10.8486C27.3449 10.4087 30.4192 8.62826 30.9425 8.43449C31.3163 8.29543 31.3661 8.39118 31.7354 8.45956H31.7377Z" fill="#E7E7E7"/>
        <path d="M6.35954 10.2942C6.47281 10.6475 6.26892 11.279 5.82489 11.1787C5.64592 11.1376 2.90925 9.53732 2.65778 9.34583C2.04837 8.88306 2.16618 8.15814 2.89339 8.41801C3.99893 8.81239 5.15432 9.99552 6.35954 10.2964V10.2942Z" fill="#E7E7E7"/>
        <path d="M9.06197 2.33072C9.23188 2.42874 10.8154 5.44014 10.94 5.80032C11.1734 6.47509 10.5572 6.6757 10.1494 6.12631C9.41764 5.14379 8.90338 3.6757 8.1875 2.64303C8.37327 2.35351 8.76519 2.15746 9.06423 2.33072H9.06197Z" fill="#E7E7E7"/>
        <path d="M25.622 2.30395C25.8599 2.54787 24.1019 5.69605 23.778 6.03116C23.4744 6.34575 23.4585 6.50988 22.9058 6.40502C22.6702 6.16793 24.3194 3.13602 24.6139 2.769C24.9084 2.40198 25.101 2.22417 25.622 2.30395Z" fill="#E7E7E7"/>
        <path d="M6.365 23.051C6.46921 23.6073 6.30836 23.6232 5.99347 23.9287C5.63779 24.2752 2.55903 26.0533 2.28944 25.7843C2.18523 25.2281 2.34608 25.2121 2.66098 24.9067C3.01665 24.5601 6.09541 22.782 6.365 23.051Z" fill="#E7E7E7"/>
      </g>
      <defs>
        <clipPath id="clip0_737_477">
          <rect width="34" height="42" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  )
  return null
}

export default function Exhibition() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [animating, setAnimating] = useState(false)

  const newBrief = () => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => {
      setCurrentIndex(prev => (prev + 1) % BRIEFS.length)
      setAnimating(false)
    }, 300)
  }

  const currentBrief = BRIEFS[currentIndex]

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <div className={styles.logo}>
          <svg width="36" height="27" viewBox="0 0 66 49" fill="none">
            <path d="M12.7285 47C12.7285 48.1046 13.6239 49 14.7285 49C15.8331 49 16.7285 48.1046 16.7285 47L14.7285 47L12.7285 47ZM16.1427 19.5858C15.3617 18.8047 14.0954 18.8047 13.3143 19.5858L0.586382 32.3137C-0.194667 33.0948 -0.194667 34.3611 0.586382 35.1421C1.36743 35.9232 2.63376 35.9232 3.41481 35.1421L14.7285 23.8284L26.0422 35.1421C26.8233 35.9232 28.0896 35.9232 28.8707 35.1421C29.6517 34.3611 29.6517 33.0948 28.8707 32.3137L16.1427 19.5858ZM14.7285 47L16.7285 47L16.7285 21L14.7285 21L12.7285 21L12.7285 47L14.7285 47Z" fill="#252525"/>
            <circle cx="14.2285" cy="7.5" r="7" fill="#252525"/>
            <path d="M30.7285 47C30.7285 48.1046 31.6239 49 32.7285 49C33.8331 49 34.7285 48.1046 34.7285 47L32.7285 47L30.7285 47ZM34.1427 19.5858C33.3617 18.8047 32.0954 18.8047 31.3143 19.5858L18.5864 32.3137C17.8053 33.0948 17.8053 34.3611 18.5864 35.1421C19.3674 35.9232 20.6338 35.9232 21.4148 35.1421L32.7285 23.8284L44.0422 35.1421C44.8233 35.9232 46.0896 35.9232 46.8707 35.1421C47.6517 34.3611 47.6517 33.0948 46.8707 32.3137L34.1427 19.5858ZM32.7285 47L34.7285 47L34.7285 21L32.7285 21L30.7285 21L30.7285 47L32.7285 47Z" fill="#252525"/>
            <circle cx="32.2285" cy="7.5" r="7" fill="#252525"/>
            <path d="M48.7285 47C48.7285 48.1046 49.6239 49 50.7285 49C51.8331 49 52.7285 48.1046 52.7285 47L50.7285 47L48.7285 47ZM52.1427 19.5858C51.3617 18.8047 50.0954 18.8047 49.3143 19.5858L36.5864 32.3137C35.8053 33.0948 35.8053 34.3611 36.5864 35.1421C37.3674 35.9232 38.6338 35.9232 39.4148 35.1421L50.7285 23.8284L62.0422 35.1421C62.8233 35.9232 64.0896 35.9232 64.8707 35.1421C65.6517 34.3611 65.6517 33.0948 64.8707 32.3137L52.1427 19.5858ZM50.7285 47L52.7285 47L52.7285 21L50.7285 21L48.7285 21L48.7285 47L50.7285 47Z" fill="#252525"/>
            <circle cx="50.2285" cy="7.5" r="7" fill="#252525"/>
          </svg>
          <span className={styles.wordmark}>noded</span>
        </div>
        <div className={styles.topRight}>
          <span className={styles.newBriefHint}>Click the button to generate a new brief.</span>
          <button className={styles.newBriefBtn} onClick={newBrief}>New brief</button>
        </div>
      </div>

      <div className={`${styles.content} ${animating ? styles.fadeOut : styles.fadeIn}`}>
        <div className={styles.topicPill}>{currentBrief.topic}</div>
        <div className={styles.question}>{currentBrief.question}</div>
        <div className={styles.cards}>
          {currentBrief.nodes.map(node => (
            <div key={node.num} className={styles.card}>
              <div className={styles.cardNum}>{node.num}</div>
              <div className={styles.cardDivider} />
              <div className={styles.cardYear}>{node.year}</div>
              <div className={styles.cardTitle}>{node.title}</div>
              <div className={styles.cardIcon}>
                <NodeIcon type={node.icon} />
              </div>
              <div className={styles.cardType}>{node.type}</div>
            </div>
          ))}
        </div>
        <div className={styles.instructions}>
          Map out your nodes and visualise their impact.
        </div>
      </div>
    </div>
  )
}