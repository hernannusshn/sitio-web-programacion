import { cpSync, mkdirSync, rmSync } from "node:fs";

rmSync("public", { recursive: true, force: true });
mkdirSync("public");
for (const path of ["index.html", "pages", "styles", "assets"]) {
    cpSync(path, `public/${path}`, { recursive: true });
}
