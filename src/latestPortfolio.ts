export const latestPortfolio = [
  ["Gbry0g5XvVQ", "Cien Viejos 2 x Mario Pergolini", "Otro Dia Perdido - El Trece TV"],
  ["aH5wEMmTs84", "Trailer \"Egresan\" para El Trece TV", "Otro Dia Perdido - El Trece TV"],
  ["96eLg4t7CFI", "Mercedes Corta – Final"],
  ["xLoAJjKpkhc", "Ataque al consumidor"],
  ["BDK86ZlCVrE", "Zuffa Detalles", "UFC"],
  ["GyqpyZgxKfc", "Castell", undefined, true],
  ["fpIWrcnQWrg", "Ciel", undefined, true],
  ["A_MrEsgYV4A", "Panteme", undefined, true],
  ["hfZRVxenF7A", "Unión Ganadera – Familia"],
  ["dnESL1h-E_U", "ATO"],
  ["Pj0CjNxA3oQ", "Resumen 2026"],
  ["3eNPMrRxuP8", "Familia Unión"],
  ["QYncYsByA_s", "Falcon Demo 2"],
  ["rJ_fLd4DNmI", "Livotek"],
  ["EU5wQl03_tI", "Banco Azteca", "Director Gustavo, prod. hibrida ia"],
  ["ea4mMotZDv0", "Sé Dronar"],
  ["trcPEAiJnWw", "Purina Pro Plan"],
  ["fRISQLrJ-5M", "Unión Ganadera", "Disney +"],
  ["T6Oy4ya40LM", "Cien Viejos 1 x Mario Pergolini", "Otro Dia Perdido - El Trece TV"],
  ["AIwKF2gjO4Q", "Bebés"],
  ["0CFhnrWzFWw", "Hermanito"],
  ["D-vevR9vp6w", "La Selva", "Director Gustavo, prod. ia"],
  ["SVVuUyF42pw", "Nos Belmo", "Spec Ad para Fan#34"],
  ["2xLItyHnOmY", "Torneo de farmear traumas", "Cortometraje de Cacho"],
  ["cTnWfKhAZp8", "Ricardo y Diego (Prueba de Realismo)", "Spec Ad, prueba de realismo"],
  ["3CpBsTqDOgg", "Día de la Madre", "Otro Dia Perdido - El Trece TV"],
  ["HO4sb3TcWqQ", "Corega Tabs", "Spec Ad para agencia Lado c"],
  ["ry9oRxCzbR4", "Atilio", "Otro Dia Perdido - El Trece TV"],
  ["h63ieQlg0iQ", "Antiniños", "Otro Dia Perdido - El Trece TV"],
  ["CFxw5jKBkwQ", "Zuffa ad 2", "Spec Ad para UFC"],
  ["O9KEur-VW_w", "Obras incompletas de la literatura", "Otro Dia Perdido - El Trece TV"],
  ["l6oCqdbaQMk", "Héctor", "Otro Dia Perdido - El Trece TV"],
  ["CwTDGbLCUZg", "Deye", "para agencia FAN#34"],
  ["KUehCHKCjuw", "Leonardo", "Otro Dia Perdido - El Trece TV"],
  ["SFnzIT_hTi8", "Bolden", "para agencia FAN#34"],
  ["3bXEqsWvAIM", "Juez de Paz", "Otro Dia Perdido - El Trece TV"],
  ["jlN7I8QnkGc", "La IA nos va a matar", "cortometraje de Cacho"],
  ["QHpR8EF-0wo", "El paso", "Otro Dia Perdido - El Trece TV"],
  ["0Xz7w5Zr-Ds", "Hombre melancolía", "Otro Dia Perdido - El Trece TV"],
  ["BHzVYKz1Vu0", "Woodman", "Otro Dia Perdido - El Trece TV"],
  ["zMWG0qTs-3Q", "Deye BESS", "Agencia FAN#34"],
  ["8A85v7EUeyU", "Los 80 de Cacho", "Cortometraje de Cacho"],
  ["prer4Pmo5vk", "Día del Niño", "Otro Dia Perdido - El Trece TV"],
  ["YEhWDL8I3Co", "Umberto Umbando", "Otro Dia Perdido - El Trece TV"],
  ["dsyrci2KzJM", "Día del Estudiante", "Otro Dia Perdido - El Trece TV"],
  ["3XNfxJcSNP0", "UFC intro", "UFC"],
  ["uS-hbe3Q38w", "Vinnic", "para la agencia FAN#34"],
  ["TbqhkhtqOaM", "Enfriemos", "Otro Dia Perdido - El Trece TV"],
  ["RDftwUDE8LA", "Moicano x UFC", "UFC"],
  ["QH36fKFHoRw", "Chinfield", "video institucional"],
  ["pkup7kWxHxg", "Snack good show", "Spec Ad para Fan#34"],
  ["W4DM487Lf2g", "Mi Club", "Discoteca"],
] as const satisfies readonly (readonly [id: string, title: string, credit?: string, isShort?: boolean])[];

type LatestVideoId = (typeof latestPortfolio)[number][0];

// A single entry takes the full row. Two or three entries share it.
export const latestPortfolioRows = [
  ['Gbry0g5XvVQ'],                         // Cien Viejos 2
  ['aH5wEMmTs84'],                         // Egresan
  ['96eLg4t7CFI', 'xLoAJjKpkhc', 'BDK86ZlCVrE'], // Mercedes Corta + Ataque al consumidor + Zuffa Detalles
  ['GyqpyZgxKfc', 'fpIWrcnQWrg', 'A_MrEsgYV4A'], // Castell + Ciel + Panteme (verticales)
  ['hfZRVxenF7A', 'dnESL1h-E_U'],          // Unión Ganadera – Familia + ATO
  ['Pj0CjNxA3oQ', '3eNPMrRxuP8'],          // Resumen 2026 + Familia Unión
  ['QYncYsByA_s', 'rJ_fLd4DNmI'],          // Falcon Demo 2 + Livotek
  ['EU5wQl03_tI'],                         // Banco Azteca
  ['ea4mMotZDv0'],                         // Sé Dronar
  ['trcPEAiJnWw'],                         // Purina Pro Plan
  ['fRISQLrJ-5M', 'D-vevR9vp6w'],          // Unión Ganadera + La Selva
  ['T6Oy4ya40LM'],                         // Cien Viejos 1
  ['AIwKF2gjO4Q', '0CFhnrWzFWw'],          // Bebés + Hermanito
  ['SVVuUyF42pw', 'cTnWfKhAZp8'],          // Nos Belmo + Ricardo y Diego
  ['2xLItyHnOmY'],                         // Torneo de farmear traumas
  ['3CpBsTqDOgg', 'pkup7kWxHxg'],          // Día de la Madre + Snack good show
  ['ry9oRxCzbR4', 'h63ieQlg0iQ'],          // Atilio + Antiniños
  ['CFxw5jKBkwQ', 'O9KEur-VW_w'],          // Zuffa ad 2 + Obras incompletas
  ['l6oCqdbaQMk'],                         // Héctor
  ['CwTDGbLCUZg', 'SFnzIT_hTi8'],          // Deye + Bolden
  ['0Xz7w5Zr-Ds'],                         // Hombre melancolía
  ['QHpR8EF-0wo', 'BHzVYKz1Vu0'],          // El paso + Woodman
  ['zMWG0qTs-3Q'],                         // Deye BESS
  ['dsyrci2KzJM', 'prer4Pmo5vk'],          // Día del Estudiante + Día del Niño
  ['8A85v7EUeyU'],                         // Los 80 de Cacho
  ['uS-hbe3Q38w'],                         // Vinnic
] as const satisfies readonly (readonly [LatestVideoId] | readonly [LatestVideoId, LatestVideoId] | readonly [LatestVideoId, LatestVideoId, LatestVideoId])[];
