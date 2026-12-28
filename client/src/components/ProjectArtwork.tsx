import { Code2 } from "lucide-react";
import type { PortfolioProject } from "../data/projects";

type ProjectArtworkProps = {
  project: PortfolioProject;
};

export default function ProjectArtwork({ project }: ProjectArtworkProps) {
  if (project.imageUrl) {
    return (
      <div className="artwork artwork--photo" aria-hidden="true">
        <img className="artwork-photo" src={project.imageUrl} alt="" loading="lazy" />
      </div>
    );
  }
  return (
    <div className={`artwork artwork--${project.artwork}`} aria-hidden="true">
      {project.artwork === "monverse" && (
        <>
          <div className="monverse-orbit orbit-a" />
          <div className="monverse-orbit orbit-b" />
          <div className="monverse-orbit orbit-c" />
          <div className="monverse-topline"><span>MONVERSE</span><span>POKÉDEX / 001</span></div>
          <div className="monverse-console">
            <Code2 className="console-spark" size={18} aria-hidden="true" />
            <span className="console-pixel pixel-one">◈</span>
            <span className="console-pixel pixel-two">✦</span>
            <span className="console-pixel pixel-three">●</span>
            <span className="console-ring" />
          </div>
          <div className="monverse-bottomline"><span>SPECIES · TYPES · EVOLUTIONS</span><span>↗</span></div>
        </>
      )}
      {project.artwork === "math" && (
        <>
          <div className="math-topline"><span>DISCRETE MATH PLAYGROUND</span><span>GRAPHS · LOGIC · SETS</span></div>
          <svg className="math-graph" viewBox="0 0 520 250" fill="none" aria-hidden="true">
            <path d="M96 66 196 42l84 40 96 26 62 66M96 66v84l98 56 86-124M194 206l86-124 96 26 62 66M150 150l44 56 86-124M376 108l-96-26M96 66l54 84M280 82l-86 124" stroke="#1f4c8f" strokeOpacity=".55" strokeWidth="1.6" />
            <circle cx="96" cy="66" r="13" fill="#f4f7fb" stroke="#14204f" strokeWidth="2" /><circle cx="196" cy="42" r="11" fill="#e0582b" stroke="#14204f" strokeWidth="2" />
            <circle cx="280" cy="82" r="12" fill="#bfd9ee" stroke="#14204f" strokeWidth="2" /><circle cx="376" cy="108" r="11" fill="#f4f7fb" stroke="#14204f" strokeWidth="2" />
            <circle cx="150" cy="150" r="12" fill="#e9b949" stroke="#14204f" strokeWidth="2" /><circle cx="194" cy="206" r="11" fill="#2f66b5" stroke="#14204f" strokeWidth="2" />
            <circle cx="438" cy="174" r="12" fill="#f4f7fb" stroke="#14204f" strokeWidth="2" /><circle cx="280" cy="82" r="4" fill="#3d3a78" />
          </svg>
          <div className="math-truth"><span className="math-truth__label">LOGIC</span><b>P ∧ Q</b><span className="math-truth__result">TRUE</span></div>
          <div className="math-chip-row"><span>LOGIC</span><span>SETS</span><span>GRAPHS</span><span>COMBINATORICS</span></div>
        </>
      )}
      {project.artwork === "weather" && (
        <>
          <div className="weather-sun" />
          <div className="weather-panel">
            <span className="weather-label">CURRENT WEATHER · CITY LOOKUP</span>
            <div className="weather-selector"><span>Choose a country</span><b>⌄</b></div>
            <div className="weather-condition-row"><span className="weather-cloud">◌</span><span><b>City conditions</b><small>WeatherAPI response</small></span></div>
            <div className="weather-metrics"><span>WIND</span><span>PRESSURE</span><span>HUMIDITY</span></div>
          </div>
          <div className="weather-label-bottom">COUNTRY → CITY → CONDITIONS</div>
        </>
      )}
      {project.artwork === "map" && (
        <>
          <div className="map-headline"><span>THE WORLD, SELECTED</span><span>01 / COUNTRY</span></div>
          <svg className="map-shapes" viewBox="0 0 520 250" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="m46 61 28-19 35 3 13 13-7 18-18 6-9 23-18 9-16-13-20-4-7-17 19-19Zm82-40 18-9 16 8-4 15-21 3-9-17Zm54 38 31-15 31 7 19 13 28-4 17 12 32-2 20 17-15 14-27-3-22 13-10 25-18 7-8 27-20 12-18-14-4-22-18-11-4-22-22-10 8-21Zm153-10 25-14 24 3 18 14-14 13-25-3-28-13Zm43 92 21-4 18 13-11 16-21-4-7-21ZM177 181l21-10 24 6 13 17-17 16-23-4-18-14v-11Z" fill="currentColor" fillOpacity=".13" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M75 85 145 75l80 31 77-9 55-11" stroke="currentColor" strokeOpacity=".3" strokeDasharray="4 7" />
            <circle cx="294" cy="99" r="5" fill="#e0582b" />
            <circle cx="294" cy="99" r="14" stroke="#e0582b" strokeOpacity=".6" />
            <circle cx="145" cy="75" r="3" fill="#e9b949" />
          </svg>
          <div className="map-detail-card"><span>COUNTRY PROFILE</span><b>Basic info + more</b><small>Map · data · place</small></div>
          <div className="map-bottomline">SELECT A SHAPE. FOLLOW THE DATA.</div>
        </>
      )}
      {project.artwork === "tic-tac-toe" && (
        <>
          <div className="tic-title"><span>A QUICK MATCH</span><span>2 PLAYERS</span></div>
          <div className="tic-board" aria-hidden="true">
            <span className="mark-x">×</span><span /> <span className="mark-o">○</span>
            <span /> <span className="mark-x">×</span> <span />
            <span className="mark-o">○</span> <span /> <span className="mark-x">×</span>
          </div>
          <div className="tic-status"><span className="tic-status-dot" /> THREE IN A ROW</div>
          <div className="tic-bottomline">TURN LOGIC · WIN CHECK · RESET</div>
        </>
      )}
      {project.artwork === "food-cards" && (
        <>
          <div className="mini-topline"><span>FOOD CARDS</span><span>REACT PRACTICE</span></div>
          <div className="food-card-row">
            <span className="food-card"><i className="food-plate plate-a" /><b>Fresh bowl</b><small>Reusable card</small></span>
            <span className="food-card food-card--mid"><i className="food-plate plate-b" /><b>Daily plate</b><small>Same component</small></span>
            <span className="food-card"><i className="food-plate plate-c" /><b>Green plate</b><small>New data</small></span>
          </div>
          <div className="mini-bottomline">COMPONENTS · LISTS · CSS</div>
        </>
      )}
      {project.artwork === "props-practice" && (
        <>
          <div className="mini-topline"><span>PROPS PRACTICE</span><span>DATA IN</span></div>
          <div className="props-flow">
            <span className="props-source"><small>PARENT</small><b>{"{ name: 'Asha' }"}</b></span>
            <span className="props-arrow">→</span>
            <span className="props-target"><small>CHILD COMPONENT</small><b>Hello, Asha</b></span>
          </div>
          <div className="mini-bottomline">PROPS · JSX · DATA FLOW</div>
        </>
      )}
      {project.artwork === "skill-cards" && (
        <>
          <div className="mini-topline"><span>SKILL CARDS</span><span>GRID VIEW</span></div>
          <div className="skill-chip-grid">
            <span>React</span><span>JavaScript</span><span>CSS</span>
            <span>HTML</span><span>Tailwind</span><span>Git</span>
          </div>
          <div className="mini-bottomline">LISTS · GRIDS · COMPONENTS</div>
        </>
      )}
      {project.artwork === "counter-karo" && (
        <>
          <div className="mini-topline"><span>COUNTER KARO</span><span>STATE PRACTICE</span></div>
          <div className="counter-stage"><span className="counter-btn">−</span><b>12</b><span className="counter-btn counter-btn--plus">+</span></div>
          <div className="mini-bottomline">useState · EVENTS · RESET</div>
        </>
      )}
    </div>
  );
}
