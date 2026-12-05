"use client";

import { useId } from "react";
import type { CreatureModel } from "@/types";

const bodyGradient = (id: string, accent: string) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor={accent} stopOpacity="0.26" />
      <stop offset="52%" stopColor={accent} stopOpacity="0.08" />
      <stop offset="100%" stopColor="#04121b" stopOpacity="0.15" />
    </linearGradient>
    <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor={accent} stopOpacity="0.65" />
      <stop offset="100%" stopColor={accent} stopOpacity="0" />
    </radialGradient>
  </defs>
);

const line = {
  stroke: "currentColor",
  fill: "none",
  strokeWidth: 1.1,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function BaseFish({
  id,
  accent,
  variant,
}: {
  id: string;
  accent: string;
  variant: CreatureModel;
}) {
  const hugeJaw = variant === "gulper-eel";
  const angler = variant === "anglerfish";
  const longBill = variant === "swordfish";
  const hatchet = variant === "hatchetfish";
  const ribbon = variant === "grenadier" || variant === "snailfish";
  const clown = variant === "clownfish";

  return (
    <g>
      <ellipse cx="100" cy="72" rx="76" ry="52" fill={`url(#${id}-glow)`} opacity="0.35" />
      <path
        d={
          hatchet
            ? "M48 58 C66 38 122 36 148 56 C168 70 162 92 140 100 C108 112 60 102 45 82 C39 74 40 66 48 58Z"
            : hugeJaw
              ? "M42 66 C62 47 114 44 138 58 C160 68 168 82 158 94 C138 110 92 108 58 94 C40 86 34 74 42 66Z"
              : ribbon
                ? "M34 70 C60 52 122 50 162 62 C177 67 185 72 190 70 C183 78 168 84 146 88 C104 96 52 92 34 78Z"
                : "M42 70 C60 45 122 40 153 62 C164 69 171 75 180 70 C175 82 166 88 155 92 C122 108 61 102 42 78 C38 75 38 73 42 70Z"
        }
        fill={`url(#${id})`}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M42 70 L22 48 L27 67 L18 83 L42 78" fill={accent} fillOpacity="0.15" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      {longBill ? (
        <path d="M178 68 L252 66" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      ) : null}
      {clown ? (
        <>
          <path d="M72 50 C68 62 68 82 73 97" {...line} opacity="0.9" />
          <path d="M119 46 C114 60 114 87 119 103" {...line} opacity="0.9" />
          <path d="M153 62 C148 68 148 86 153 93" {...line} opacity="0.55" />
        </>
      ) : null}
      {hatchet ? (
        <>
          <path d="M88 108 L96 124" {...line} opacity="0.7" />
          <path d="M112 108 L120 122" {...line} opacity="0.7" />
          <circle cx="74" cy="58" r="2.7" fill={accent} />
        </>
      ) : null}
      {ribbon ? (
        <path d="M78 54 C88 66 88 82 80 94" {...line} opacity="0.55" />
      ) : null}
      {angler ? (
        <>
          <path d="M86 52 C88 28 98 22 110 26" {...line} />
          <circle cx="112" cy="25" r="6" fill={`url(#${id}-glow)`} />
          <circle cx="112" cy="25" r="2.2" fill={accent} />
          <path d="M64 66 L70 80 L78 66 L86 80 L94 66" stroke="currentColor" fill="none" strokeWidth="1" opacity="0.8" />
        </>
      ) : (
        <circle cx={hugeJaw ? 58 : 64} cy={hugeJaw ? 62 : 61} r="3.2" fill="#e8fffb" />
      )}
      <path d="M98 44 L116 26 L114 47" fill={accent} fillOpacity="0.12" stroke="currentColor" strokeWidth="1" />
      <path d="M118 97 L132 111 L108 103" fill={accent} fillOpacity="0.12" stroke="currentColor" strokeWidth="1" />
      {["lanternfish", "hatchetfish"].includes(variant) ? (
        <g fill={accent}>
          {[0, 1, 2, 3, 4, 5].map((dot) => (
            <circle key={dot} cx={82 + dot * 12} cy={96} r="1.4" opacity={0.9 - dot * 0.09} />
          ))}
        </g>
      ) : null}
      {hugeJaw ? <path d="M45 72 C72 86 116 88 156 92" {...line} opacity="0.65" /> : null}
    </g>
  );
}

export function CreatureGlyph({
  model,
  accent = "#7fe7dc",
  className,
  label,
}: {
  model: CreatureModel;
  accent?: string;
  className?: string;
  label?: string;
}) {
  const rawId = useId();
  const id = `glyph-${rawId.replace(/:/g, "")}`;
  const common = {
    className,
    role: label ? ("img" as const) : undefined,
    "aria-label": label,
    "aria-hidden": label ? undefined : true,
  };

  const content = (() => {
    switch (model) {
      case "turtle":
        return (
          <g>
            <ellipse cx="112" cy="76" rx="70" ry="48" fill={`url(#${id}-glow)`} opacity="0.35" />
            <path d="M46 77 C56 40 128 30 170 61 C187 74 180 98 151 108 C110 122 55 111 46 77Z" fill={`url(#${id})`} stroke="currentColor" strokeWidth="1.2" />
            <path d="M62 81 C84 56 138 52 163 72" {...line} opacity="0.65" />
            <path d="M70 73 C90 52 129 48 151 66" {...line} opacity="0.4" />
            <path d="M58 62 C30 48 18 51 12 63 C26 67 39 70 52 80" fill={accent} fillOpacity="0.12" stroke="currentColor" strokeWidth="1.1" />
            <path d="M60 94 C36 104 25 113 24 123 C40 117 51 110 66 101" fill={accent} fillOpacity="0.12" stroke="currentColor" strokeWidth="1.1" />
            <path d="M170 65 C195 55 206 55 216 62 C204 72 193 78 177 81" fill={accent} fillOpacity="0.12" stroke="currentColor" strokeWidth="1.1" />
            <path d="M172 90 C196 98 207 106 214 116 C196 112 183 104 169 98" fill={accent} fillOpacity="0.12" stroke="currentColor" strokeWidth="1.1" />
            <path d="M171 67 C190 69 198 78 195 88 C185 94 173 90 168 82" fill="#0a2930" stroke="currentColor" strokeWidth="1.1" />
            <circle cx="187" cy="76" r="2.4" fill="#eafffa" />
            <path d="M93 57 C108 47 133 47 147 57" {...line} opacity="0.35" />
          </g>
        );
      case "manta":
        return (
          <g>
            <ellipse cx="120" cy="73" rx="92" ry="42" fill={`url(#${id}-glow)`} opacity="0.3" />
            <path d="M120 38 C151 42 169 55 215 71 C173 70 157 78 147 88 C136 100 124 104 120 100 C116 104 104 100 93 88 C83 78 67 70 25 71 C71 55 89 42 120 38Z" fill={`url(#${id})`} stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M120 99 C119 114 119 124 120 133 C121 124 121 114 120 99Z" stroke="currentColor" strokeWidth="1.1" />
            <path d="M120 36 C116 28 112 24 106 22 M120 36 C124 28 128 24 134 22" {...line} opacity="0.7" />
            <path d="M87 74 C99 65 110 62 120 62 C130 62 141 65 153 74" {...line} opacity="0.35" />
            <circle cx="97" cy="47" r="2.2" fill={accent} />
            <circle cx="143" cy="47" r="2.2" fill={accent} />
          </g>
        );
      case "shark":
        return (
          <g>
            <ellipse cx="118" cy="78" rx="90" ry="36" fill={`url(#${id}-glow)`} opacity="0.3" />
            <path d="M28 78 C48 52 104 42 144 55 C166 62 180 72 202 65 C188 81 173 90 152 94 C109 103 56 96 28 84Z" fill={`url(#${id})`} stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M28 78 L6 54 L14 76 L4 98 L28 86" fill={accent} fillOpacity="0.14" stroke="currentColor" strokeWidth="1.1" />
            <path d="M107 49 L126 25 L131 52" fill={accent} fillOpacity="0.16" stroke="currentColor" strokeWidth="1.1" />
            <path d="M124 93 L143 115 L107 101" fill={accent} fillOpacity="0.13" stroke="currentColor" strokeWidth="1.1" />
            <path d="M59 78 C77 88 104 92 141 88" {...line} opacity="0.35" />
            <circle cx="162" cy="69" r="2.4" fill="#eafffa" />
            <path d="M56 67 L66 74 M51 76 L63 82 M50 85 L62 89" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
          </g>
        );
      case "dolphin":
        return (
          <g>
            <ellipse cx="114" cy="75" rx="86" ry="38" fill={`url(#${id}-glow)`} opacity="0.3" />
            <path d="M30 74 C51 52 103 47 143 58 C166 64 184 72 207 68 C195 81 181 88 159 94 C116 105 58 98 32 84Z" fill={`url(#${id})`} stroke="currentColor" strokeWidth="1.2" />
            <path d="M207 68 C222 62 228 55 231 48 C226 62 220 70 210 74" fill={accent} fillOpacity="0.12" stroke="currentColor" strokeWidth="1" />
            <path d="M96 51 L114 24 L124 55" fill={accent} fillOpacity="0.16" stroke="currentColor" strokeWidth="1.1" />
            <path d="M120 96 L136 116 L103 101" fill={accent} fillOpacity="0.12" stroke="currentColor" strokeWidth="1" />
            <path d="M70 65 L58 43 L75 57 M80 64 L74 40 L86 59" fill={accent} fillOpacity="0.12" stroke="currentColor" strokeWidth="1" />
            <path d="M191 80 C198 79 204 77 209 73" {...line} opacity="0.6" />
            <circle cx="180" cy="73" r="2.4" fill="#eafffa" />
          </g>
        );
      case "whale":
        return (
          <g>
            <ellipse cx="105" cy="76" rx="98" ry="45" fill={`url(#${id}-glow)`} opacity="0.3" />
            <path d="M22 72 C46 43 112 36 158 54 C182 63 198 76 206 89 C188 101 163 105 133 104 C85 102 46 92 22 80Z" fill={`url(#${id})`} stroke="currentColor" strokeWidth="1.2" />
            <path d="M22 72 L4 53 L10 73 L2 92 L22 82" fill={accent} fillOpacity="0.14" stroke="currentColor" strokeWidth="1" />
            <path d="M82 93 C90 105 98 113 107 119 M98 94 C105 107 113 115 121 119 M115 94 C121 106 128 114 136 117" {...line} opacity="0.4" />
            <path d="M84 53 C96 64 105 75 108 89" {...line} opacity="0.3" />
            <path d="M186 96 C192 104 203 108 214 104 C206 97 199 92 192 87" fill={accent} fillOpacity="0.12" stroke="currentColor" strokeWidth="1" />
            <circle cx="181" cy="82" r="2.4" fill="#eafffa" />
            <path d="M50 65 C72 56 98 54 120 60" {...line} opacity="0.3" />
          </g>
        );
      case "octopus":
      case "dumbo-octopus":
        return (
          <g>
            <ellipse cx="120" cy="70" rx="66" ry="55" fill={`url(#${id}-glow)`} opacity="0.32" />
            <path d="M72 66 C74 34 100 22 120 22 C141 22 168 34 169 66 C169 81 155 93 137 96 C124 98 103 96 90 91 C78 86 71 78 72 66Z" fill={`url(#${id})`} stroke="currentColor" strokeWidth="1.2" />
            <path d="M88 48 C100 43 109 43 115 48 M126 48 C132 43 142 44 151 50" {...line} opacity="0.5" />
            <circle cx="101" cy="63" r="4.2" fill="#eafffa" />
            <circle cx="142" cy="63" r="4.2" fill="#eafffa" />
            <circle cx="102" cy="63" r="1.6" fill="#04121b" />
            <circle cx="143" cy="63" r="1.6" fill="#04121b" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((arm) => {
              const startX = 92 + arm * 8;
              return (
                <path
                  key={arm}
                  d={`M${startX} 95 C${startX - 20 + arm * 3} 116 ${startX - 18 + arm * 2} 132 ${startX - 2 + arm * 2} 144`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                  opacity={0.85}
                />
              );
            })}
            {model === "dumbo-octopus" ? (
              <>
                <path d="M84 35 C64 24 48 27 44 38 C56 44 70 45 84 46" fill={accent} fillOpacity="0.16" stroke="currentColor" strokeWidth="1.1" />
                <path d="M158 35 C178 24 194 27 198 38 C186 44 172 45 158 46" fill={accent} fillOpacity="0.16" stroke="currentColor" strokeWidth="1.1" />
              </>
            ) : null}
          </g>
        );
      case "giant-squid":
      case "vampire-squid":
        return (
          <g>
            <ellipse cx="120" cy="70" rx="55" ry="58" fill={`url(#${id}-glow)`} opacity="0.3" />
            <path d="M120 18 C139 18 153 35 155 57 C157 76 145 88 120 92 C95 88 83 76 85 57 C87 35 101 18 120 18Z" fill={`url(#${id})`} stroke="currentColor" strokeWidth="1.2" />
            <path d="M85 49 C68 40 56 43 50 55 C64 59 76 62 86 66 M155 49 C172 40 184 43 190 55 C176 59 164 62 154 66" fill={accent} fillOpacity="0.14" stroke="currentColor" strokeWidth="1.1" />
            <circle cx="107" cy="55" r="4" fill="#eafffa" />
            <circle cx="135" cy="55" r="4" fill="#eafffa" />
            <circle cx="107" cy="55" r="1.4" fill="#04121b" />
            <circle cx="135" cy="55" r="1.4" fill="#04121b" />
            {model === "vampire-squid" ? (
              <>
                <path d="M91 88 C102 108 111 122 120 132 C129 122 138 108 149 88" fill={`url(#${id})`} stroke="currentColor" strokeWidth="1.1" />
                {[0, 1, 2, 3].map((web) => (
                  <path key={web} d={`M${96 + web * 16} 90 C${99 + web * 14} 107 ${108 + web * 10} 118 ${113 + web * 6} 128`} {...line} opacity="0.35" />
                ))}
              </>
            ) : (
              <>
                {[0, 1, 2, 3, 4, 5].map((tentacle) => (
                  <path
                    key={tentacle}
                    d={`M${96 + tentacle * 10} 89 C${86 + tentacle * 12} 112 ${94 + tentacle * 8} 131 ${104 + tentacle * 7} 142`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.8"
                  />
                ))}
                <path d="M120 90 L120 144" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              </>
            )}
          </g>
        );
      case "jellyfish":
        return (
          <g>
            <ellipse cx="120" cy="64" rx="68" ry="50" fill={`url(#${id}-glow)`} opacity="0.4" />
            <path d="M54 66 C54 37 82 22 120 22 C158 22 186 37 186 66 C164 78 140 83 120 83 C100 83 76 78 54 66Z" fill={`url(#${id})`} stroke="currentColor" strokeWidth="1.2" />
            <path d="M76 54 C86 44 100 40 113 42 M128 42 C145 41 160 48 168 58" {...line} opacity="0.45" />
            {[0, 1, 2, 3, 4, 5, 6].map((tentacle) => (
              <path
                key={tentacle}
                d={`M${68 + tentacle * 17} 76 C${80 + tentacle * 14} 95 ${60 + tentacle * 18} 113 ${76 + tentacle * 15} 138`}
                fill="none"
                stroke={tentacle % 2 === 0 ? "currentColor" : accent}
                strokeWidth={tentacle % 2 === 0 ? 1.4 : 0.9}
                opacity={0.55}
                strokeLinecap="round"
              />
            ))}
            <path d="M96 78 C94 99 108 108 100 128 M120 83 C122 100 113 116 121 137 M144 78 C148 99 136 109 144 130" fill="none" stroke="currentColor" strokeWidth="2.4" opacity="0.45" strokeLinecap="round" />
            <circle cx="120" cy="61" r="2" fill={accent} />
          </g>
        );
      case "siphonophore":
        return (
          <g>
            <ellipse cx="120" cy="70" rx="45" ry="62" fill={`url(#${id}-glow)`} opacity="0.3" />
            <path d="M121 17 C133 29 135 41 127 50 C119 58 111 64 116 76 C121 88 134 91 129 106 C125 118 113 124 107 136" {...line} strokeWidth="2" opacity="0.7" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((bell) => {
              const y = 26 + bell * 12.4;
              const side = bell % 2 === 0 ? -1 : 1;
              return (
                <g key={bell} transform={`translate(${120 + side * 8} ${y})`}>
                  <path d={`M${-13 * side} 0 C0 -9 ${16 * side} -7 ${20 * side} 4 C8 9 ${-4 * side} 8 ${-13 * side} 0Z`} fill={accent} fillOpacity="0.12" stroke="currentColor" strokeWidth="0.9" />
                  <path d={`M${2 * side} 5 C${10 * side} 12 ${-8 * side} 17 ${6 * side} 24`} fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.5" />
                </g>
              );
            })}
            <circle cx="120" cy="17" r="5" fill={accent} fillOpacity="0.3" stroke="currentColor" strokeWidth="1" />
          </g>
        );
      case "sea-cucumber":
        return (
          <g>
            <ellipse cx="120" cy="78" rx="88" ry="40" fill={`url(#${id}-glow)`} opacity="0.26" />
            <path d="M34 83 C55 61 100 55 142 63 C171 68 191 80 199 92 C180 106 149 110 112 106 C77 103 50 96 34 89Z" fill={`url(#${id})`} stroke="currentColor" strokeWidth="1.2" />
            {[0, 1, 2, 3, 4, 5].map((spine) => (
              <path key={spine} d={`M${60 + spine * 22} 65 L${62 + spine * 21} 51 M${70 + spine * 21} 76 L${74 + spine * 20} 62`} stroke="currentColor" strokeWidth="1" opacity="0.45" />
            ))}
            {[0, 1, 2, 3, 4].map((leg) => (
              <path key={leg} d={`M${58 + leg * 28} 102 L${62 + leg * 27} 116`} stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
            ))}
            <path d="M43 78 C55 84 66 86 76 85" {...line} opacity="0.35" />
          </g>
        );
      case "brittle-star":
        return (
          <g transform="translate(0 4)">
            <ellipse cx="120" cy="77" rx="85" ry="55" fill={`url(#${id}-glow)`} opacity="0.3" />
            <circle cx="120" cy="77" r="25" fill={`url(#${id})`} stroke="currentColor" strokeWidth="1.2" />
            <path d="M120 77 C111 47 107 24 120 10 C127 27 131 50 120 77Z" fill={accent} fillOpacity="0.09" stroke="currentColor" strokeWidth="1.4" />
            <path d="M120 77 C148 58 172 49 198 55 C183 69 157 80 120 77Z" fill={accent} fillOpacity="0.09" stroke="currentColor" strokeWidth="1.4" />
            <path d="M120 77 C149 93 165 111 163 137 C145 124 127 102 120 77Z" fill={accent} fillOpacity="0.09" stroke="currentColor" strokeWidth="1.4" />
            <path d="M120 77 C97 97 77 109 52 106 C64 88 90 79 120 77Z" fill={accent} fillOpacity="0.09" stroke="currentColor" strokeWidth="1.4" />
            <path d="M120 77 C96 60 77 39 79 13 C98 28 114 52 120 77Z" fill={accent} fillOpacity="0.09" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="120" cy="77" r="14" {...line} opacity="0.4" />
            <circle cx="120" cy="77" r="3" fill={accent} />
          </g>
        );
      case "amphipod":
      case "hadal-amphipod":
        return (
          <g>
            <ellipse cx="123" cy="76" rx="84" ry="42" fill={`url(#${id}-glow)`} opacity="0.28" />
            <path d="M48 83 C53 58 78 48 104 49 C131 50 160 58 184 72 C201 81 204 94 190 100 C172 107 152 104 133 99 C107 93 72 97 52 91Z" fill={`url(#${id})`} stroke="currentColor" strokeWidth="1.2" />
            {[0, 1, 2, 3, 4, 5].map((segment) => (
              <path key={segment} d={`M${78 + segment * 18} 50 C${76 + segment * 18} 68 ${78 + segment * 18} 84 ${82 + segment * 18} 99`} {...line} opacity="0.42" />
            ))}
            {[0, 1, 2, 3, 4].map((leg) => (
              <path key={leg} d={`M${83 + leg * 19} 94 C${76 + leg * 21} 111 ${84 + leg * 20} 117 ${90 + leg * 19} 121`} fill="none" stroke="currentColor" strokeWidth="1.7" opacity="0.65" strokeLinecap="round" />
            ))}
            <path d="M52 85 C31 80 20 86 14 98 M53 78 C30 68 19 69 8 78 M57 72 C43 56 33 53 24 57" fill="none" stroke="currentColor" strokeWidth="1.1" opacity="0.65" strokeLinecap="round" />
            <path d="M186 72 C199 58 209 55 222 59 C212 66 207 74 203 82" fill="none" stroke="currentColor" strokeWidth="1.1" opacity="0.6" />
            <circle cx="66" cy="72" r="2.8" fill="#eafffa" />
            <circle cx="68" cy="71" r="1" fill="#04121b" />
          </g>
        );
      case "xenophyophore":
        return (
          <g>
            <ellipse cx="120" cy="82" rx="85" ry="47" fill={`url(#${id}-glow)`} opacity="0.3" />
            <path d="M42 102 C56 79 86 74 96 55 C104 39 124 40 131 54 C139 72 164 72 180 53 C196 72 193 92 179 104 C153 119 78 120 42 102Z" fill={`url(#${id})`} stroke="currentColor" strokeWidth="1.2" />
            <path d="M55 94 C66 80 85 80 92 65 M104 106 C105 88 118 78 119 62 M133 109 C138 91 150 84 154 68 M166 99 C169 88 177 82 181 72" {...line} opacity="0.45" />
            {[0, 1, 2, 3, 4, 5, 6].map((node) => (
              <circle key={node} cx={68 + (node * 23) % 94} cy={58 + (node * 17) % 44} r={1.4 + (node % 3)} fill={accent} opacity="0.65" />
            ))}
            <path d="M58 108 C86 115 150 116 177 105" {...line} opacity="0.35" />
          </g>
        );
      default:
        return <BaseFish id={id} accent={accent} variant={model} />;
    }
  })();

  return (
    <svg
      {...common}
      viewBox="0 0 240 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ color: accent }}
    >
      {bodyGradient(id, accent)}
      {content}
      <circle cx="205" cy="124" r="1.4" fill={accent} opacity="0.5" />
      <circle cx="196" cy="131" r="0.8" fill={accent} opacity="0.35" />
    </svg>
  );
}
