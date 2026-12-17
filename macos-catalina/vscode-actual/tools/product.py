#!/usr/bin/env python3
# product.json: datos separados del VS Code normal y sin autoactualización.
import json, sys
p = sys.argv[1]; d = json.load(open(p))
d['nameShort'] = 'Code Actual'
d['nameLong'] = 'VS Code Actual'
d['dataFolderName'] = '.vscode-actual'
d['darwinBundleIdentifier'] = 'com.microsoft.VSCodeActual'
d['applicationName'] = 'code-actual'
d['urlProtocol'] = 'vscode-actual'
for k in ('updateUrl', 'downloadUrl'): d.pop(k, None)
json.dump(d, open(p, 'w'), indent='\t')
