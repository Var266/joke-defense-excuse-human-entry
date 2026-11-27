import { mkdirSync, writeFileSync } from "node:fs";

// Final pick from CANDIDATES.md: the rate-limit line beat the token line
// because "never" lands harder than "finish" as the last word.
const excuse = "Your request hit my rate limit, so I rescheduled it for never.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse);
