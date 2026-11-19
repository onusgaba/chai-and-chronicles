import os, re

files = ['index.html', 'menu.html', 'about.html', 'gallery.html', 'contact.html']
missing = []

for f in files:
    if not os.path.exists(f):
        missing.append(f)
        continue
    with open(f, 'r', encoding='utf-8') as fp:
        content = fp.read()
    
    # check img src
    imgs = re.findall(r'src=["\']([^"\']+)["\']', content)
    for src in imgs:
        if not src or src.startswith('http') or src.startswith('data:'):
            continue
        clean = src.lstrip('./').replace('/', os.sep)
        if not os.path.exists(clean):
            missing.append(f"{f} -> img: {src} ({clean})")

    # check css
    links = re.findall(r'href=["\']([^"\']+\.css)["\']', content)
    for href in links:
        if not href or href.startswith('http'):
            continue
        clean = href.lstrip('./').replace('/', os.sep)
        if not os.path.exists(clean):
            missing.append(f"{f} -> css: {href}")

    # check scripts
    scripts = re.findall(r'<script\s+src=["\']([^"\']+)["\']', content)
    for sc in scripts:
        if not sc or sc.startswith('http'):
            continue
        clean = sc.lstrip('./').replace('/', os.sep)
        if not os.path.exists(clean):
            missing.append(f"{f} -> script: {sc}")

print("Verification Result:")
if missing:
    for m in missing:
        print("  MISSING:", m)
else:
    print("  SUCCESS: ALL 5 PAGES, ALL IMAGES, SCRIPTS, AND CSS SHEETS VERIFIED 100% OK!")
