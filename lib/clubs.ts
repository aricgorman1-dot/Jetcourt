/** Club kits and brooms, taken from the game. Any club can ride any broom; these pairings are only for show. */
export const clubs = [
  { id: "azure", name: "Port Azure", code: "AZR", main: "#1047b2", ink: "#a9caff", glow: "#2f7bff", darkNumber: false, broom: "sport_foil", broomName: "C01 Carbon" },
  { id: "ember", name: "Ember Coast", code: "EMB", main: "#cc1229", ink: "#ff9c91", glow: "#ff4a3d", darkNumber: false, broom: "race1", broomName: "Redline" },
  { id: "volt", name: "Volt Union", code: "VLT", main: "#f6c13e", ink: "#dafa43", glow: "#dafa43", darkNumber: true, broom: "race3", broomName: "Relay" },
  { id: "glacier", name: "Glacier City", code: "GLC", main: "#f5f2e8", ink: "#e0f9ff", glow: "#4fd8f0", darkNumber: true, broom: "road5", broomName: "Breakwater" },
  { id: "orchid", name: "Orchid Drift", code: "ORC", main: "#6c347c", ink: "#d796ff", glow: "#b75cff", darkNumber: false, broom: "race2", broomName: "Pursuit" },
  { id: "eclipse", name: "Eclipse United", code: "ECL", main: "#222633", ink: "#ffac51", glow: "#fd872d", darkNumber: false, broom: "race6", broomName: "Crosswind" },
] as const;
