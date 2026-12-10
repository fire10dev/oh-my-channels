# Scaffold <slug>/remotion from tools/short-kit (shared engine/fx/kit); node_modules + music are symlinked/copied from existing drafts.
# Usage: new_short.py <slug> [--sync]   (--sync re-copies shared src files into an existing draft, keeps script.json/Scenes.tsx/narration)
import sys, shutil, pathlib
here = pathlib.Path(__file__).resolve().parent; drafts = here.parent; kit = here/"short-kit"
slug = sys.argv[1]; r = drafts/slug/"remotion"; (r/"src").mkdir(parents=True, exist_ok=True)
for f in [".gitignore", ".prettierrc", "eslint.config.mjs", "package.json", "package-lock.json", "remotion.config.ts", "tsconfig.json", "speed.py", "narrate.py"]:
    shutil.copy(kit/f, r/f)
for f in ["kit.tsx", "evidence.tsx", "engine.tsx", "fx.tsx", "index.ts", "Root.tsx"]:
    shutil.copy(kit/"src"/f, r/"src"/f)
nm = r/"node_modules"
if not nm.exists(): nm.symlink_to(drafts/"dong-van-fossil/remotion/node_modules")
(r/"public/music").mkdir(parents=True, exist_ok=True); (r/"public/audio/orig").mkdir(parents=True, exist_ok=True)
m = r/"public/music/cave-cold-case.mp3"
if not m.exists(): shutil.copy(drafts/"thamkhuyen-giganto/remotion/public/music/cave-cold-case.mp3", m)
pi = r/"public/img"
if not pi.exists(): pi.symlink_to(drafts/slug/"img")
(drafts/slug/"img").mkdir(exist_ok=True); (drafts/slug/".gitignore").write_text("img/\n")
vm = drafts/"trang-an-ngan-bien/img/vnmap.png"  # shared Vietnam location map (Uwe Dedering, CC BY-SA 3.0)
if vm.exists() and not (drafts/slug/"img/vnmap.png").exists(): shutil.copy(vm, drafts/slug/"img/vnmap.png")
print("ok", r)
