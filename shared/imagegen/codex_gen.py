"""Image queue via Codex CLI's built-in image generation (works when agy quota is exhausted).
Usage: python3 shared/imagegen/codex_gen.py <queue.json> <outdir> [--ref a.jpg,b.jpg] [--ar 16:9|9:16] [--timeout 400]
queue.json = [["file.jpg", "prompt"], ...] (same format as agy_gen.py); existing files are skipped.
Reference images (--ref) are attached with `codex exec -i` to lock style and recurring characters.
Runs outside Claude: read only the per-file lines and the SUMMARY line.
"""
import argparse, json, pathlib, subprocess, time, tempfile, shutil

ASK = ('Use your image generation tool to create exactly ONE image, {AR} aspect ratio (landscape 16:9 = about 1672x941; portrait 9:16 = about 941x1672). '
       '{REF}Save it as PNG to this exact path: {OUT} . Do not ask questions, do not create any other files. '
       'Reply with just DONE when the file exists, or NO_IMAGE_TOOL if you cannot generate images. Image description: ')
REF = ('The attached reference images define the art style (2D cartoon storybook, bold black outlines, flat cel shading, colour palette) '
       'and the recurring character designs: match them closely, especially the small hooded brown hairy brownie if he appears. Do not copy their compositions. ')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('queue'); ap.add_argument('outdir')
    ap.add_argument('--ref', default='')
    ap.add_argument('--ar', default='16:9')
    ap.add_argument('--timeout', type=int, default=400)
    a = ap.parse_args()
    out = pathlib.Path(a.outdir).resolve(); out.mkdir(parents=True, exist_ok=True)
    refs = [str(pathlib.Path(r).resolve()) for r in a.ref.split(',') if r]
    ok = fail = skip = 0
    for name, prompt in json.loads(pathlib.Path(a.queue).read_text()):
        dst = out / name
        if dst.exists():
            skip += 1; continue
        tmpd = pathlib.Path(tempfile.mkdtemp(prefix='cxg-')); png = tmpd / (dst.stem + '.png')
        msg = ASK.replace('{AR}', a.ar).replace('{REF}', REF if refs else '').replace('{OUT}', str(png)) + prompt
        cmd = ['codex', 'exec', '--skip-git-repo-check', '-s', 'workspace-write', '-C', str(tmpd)]
        for r in refs: cmd += ['-i', r]
        t0 = time.time()
        try:
            subprocess.run(cmd + ['--', msg], capture_output=True, text=True, timeout=a.timeout, stdin=subprocess.DEVNULL)
        except subprocess.TimeoutExpired:
            pass
        if png.exists() and png.stat().st_size > 50000:
            if dst.suffix.lower() in ('.jpg', '.jpeg'):
                subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '92', str(png), '--out', str(dst)], capture_output=True)
            else:
                shutil.copy(png, dst)
            print(f'{name} ok {time.time() - t0:.0f}s', flush=True); ok += 1
        else:
            print(f'{name} FAIL {time.time() - t0:.0f}s', flush=True); fail += 1
        shutil.rmtree(tmpd, ignore_errors=True)
    print(f'SUMMARY ok={ok} fail={fail} skip={skip}', flush=True)


if __name__ == '__main__':
    main()
