/**
 * 랜딩 페이지용 폰트 서브셋을 만든다(원본 합계 약 5MB → 수백 KB).
 *
 * - Pretendard(본문): ASCII + KS X 1001 한글 2,350자 + 페이지에 쓰인 글자
 *   (시뮬레이션 채팅에 사용자가 아무 말이나 칠 수 있어서 넉넉하게 둔다)
 * - Paperlogy ExtraBold(제목), 신촌랩소디(로고): 페이지에 쓰인 글자만
 *
 * 페이지 문구를 바꿨으면 다시 실행한다. subset-font 패키지가 필요하다:
 *   mkdir tmp-fontsub && cd tmp-fontsub && npm init -y && npm i subset-font@2
 *   node <repo>/apps/landing/scripts/subset-fonts.mjs <repo>
 * (subset-font는 현재 작업 폴더의 node_modules에서 찾는다)
 */
import { createRequire } from "node:module";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const require = createRequire(path.join(process.cwd(), "noop.js"));
const subsetFont = require("subset-font");

const repo = path.resolve(process.argv[2] ?? ".");
const landing = path.join(repo, "apps/landing");
const srcFonts = path.join(repo, "apps/extension/public/fonts");

const pageText =
  (await readFile(path.join(landing, "index.html"), "utf8")) +
  (await readFile(path.join(landing, "app.js"), "utf8"));

let ascii = "";
for (let c = 0x20; c < 0x7f; c++) ascii += String.fromCharCode(c);
const punct = "“”‘’·…→←↑↓✓※—–「」『』《》〈〉①②③";

let ksx = "";
const decoder = new TextDecoder("euc-kr");
for (let hi = 0xb0; hi <= 0xc8; hi++) {
  for (let lo = 0xa1; lo <= 0xfe; lo++) ksx += decoder.decode(new Uint8Array([hi, lo]));
}

const uniq = (s) => Array.from(new Set(Array.from(s))).join("");

const jobs = [
  {
    src: path.join(srcFonts, "Pretendard-1.3.9/PretendardVariable.woff2"),
    out: "pretendard-subset.woff2",
    text: uniq(ascii + punct + ksx + pageText),
    variationAxes: undefined,
  },
  {
    src: path.join(srcFonts, "Paperlogy-1.001/Paperlogy-8ExtraBold.ttf"),
    out: "paperlogy-extrabold-subset.woff2",
    text: uniq(ascii + punct + pageText),
  },
  {
    src: path.join(srcFonts, "SinchonRhapsodyTTF-ExtraBold_(2).ttf"),
    out: "sinchon-subset.woff2",
    text: uniq("Watchroom와치룸 "),
  },
];

await mkdir(path.join(landing, "fonts"), { recursive: true });
for (const job of jobs) {
  const input = await readFile(job.src);
  const output = await subsetFont(input, job.text, { targetFormat: "woff2" });
  await writeFile(path.join(landing, "fonts", job.out), output);
  console.log(`${job.out}: ${(input.length / 1024).toFixed(0)}KB → ${(output.length / 1024).toFixed(0)}KB`);
}
