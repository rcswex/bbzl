"""为超级版更新浏览器可直接读取的字库文件和资源版本号。"""
from pathlib import Path
import re,json,hashlib
site=Path(__file__).resolve().parents[1]
folder=site/'banks/pro'
data={}
for key in ['thunder','motion','poetry','geometry','building','asm','quantum','ascii']:
    text=(folder/(key+'.ini')).read_text(encoding='utf-8-sig').strip()
    if '【主库】' not in text or '【概率】' not in text:
        raise SystemExit(f'{key}.ini 缺少基础栏目。')
    data[key]=text
content='const proFiles='+json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+';\n'
(folder/'offline.js').write_bytes(content.encode('utf-8'))
def update_version(m):
    path=m[1]
    rev=hashlib.sha256((site/path).read_bytes()).hexdigest()[:10]
    return '"./'+path+'?rev='+rev+'"'
index=site/'index.html'
text=re.sub(r'"\./([a-zA-Z0-9_/-]+\.(?:js|css))(?:\?rev=[\w]+)?"',update_version,index.read_text(encoding='utf-8'))
index.write_bytes(text.encode('utf-8'))
print('已更新超级版字库和页面资源版本号。')
