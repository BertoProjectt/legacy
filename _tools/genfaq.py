#!/usr/bin/env python3
"""Regenera _data/faq.yml a partir de la sección de preguntas frecuentes de cada README de mac-antiguo/ y windows-antiguo/, y de las guías principales de Catalina. Ejecutar desde la raíz del repo."""
import re, yaml
pages=["mac-antiguo/README.md","mac-antiguo/README.en.md"]+[f"mac-antiguo/{a}/README{e}.md" for a in ["ia","claude","claude-code","claude-desktop","navegadores","vscode","spotify","python-homebrew","adaptar","big-sur","monterey","mojave","high-sierra","github","sierra","node","codex","ffmpeg","displaylink","electron","xcode","que-funciona","libreoffice","office","discord","zoom","telegram","photoshop","teams","minecraft","docker","obs","steam","slack","blender","audacity","vlc","dropbox-google-drive","chatgpt-intel","obsidian","1password-bitwarden","brave","edge","opera-vivaldi","whatsapp","signal","notion","ventura","teamviewer","virtualbox-parallels","calibre-anki","transmission-qbittorrent","safari","postman-insomnia","utilidades","vpn","cursor-zed","gimp-inkscape-krita"] for e in ["",".en"]]+[f"macos-catalina/{a}/README{e}.md" for a in ["descargar-catalina","claude-code","claude-desktop","vscode","spotify","github","ffmpeg","red-y-dns","codex","gather","tapa-cerrada","phonebox","uv-python-graphify","displaylink","echo-dot-alexa","iconos-apps","subtitulos-vosk","skills-claude-code","control-desde-movil","whatsapp","vscode-actual","chrome-actual","discord-actual","obsidian-actual","signal-actual","notion-actual","brave-actual","postman-actual","chatgpt-actual","claude-desktop-actual","deepseek"] for e in ["",".en"]]
pages+=["macos-catalina/README.md","macos-catalina/README.en.md"]
pages+=[f"windows-antiguo/{a}README{e}.md" for a in ["","navegadores/","claude/","programar/"] for e in ["",".en"]]
out={}
for p in pages:
    s=open(p).read()
    m=re.search(r'## (Preguntas frecuentes|FAQ)\n(.*?)(\n## |\n\[←|\Z)',s,re.S)
    qs=re.findall(r'\*\*(.+?)\*\*\n(.+?)(?:\n\n|\Z)',m.group(2).strip()+"\n\n",re.S)
    def clean(t):
        t=re.sub(r'\[([^\]]+)\]\([^)]+\)',r'\1',t)
        return ' '.join(t.replace('`','').replace('**','').split())
    out[p]=[{"q":clean(q),"a":clean(a)} for q,a in qs]
with open("_data/faq.yml","w") as f:
    f.write("# Preguntas frecuentes por página (FAQPage en JSON-LD). Deben coincidir con la sección visible de cada página.\n# Se regenera desde los README con: python3 _tools/genfaq.py\n")
    yaml.safe_dump(out,f,allow_unicode=True,sort_keys=False,width=1000)
