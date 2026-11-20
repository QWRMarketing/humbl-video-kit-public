# Map data for the route-map rebuild: Natural Earth 1:50m countries (public domain), reduced to outer rings with two decimals,
# written as a plain script (map.js) so the page can load it from disk. Download only.
import json, os, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
SRC = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson'
if not os.path.exists('ne_50m.geojson'):
    urllib.request.urlretrieve(SRC, 'ne_50m.geojson')
print('source MB', round(os.path.getsize('ne_50m.geojson') / 1e6, 1))
gj = json.load(open('ne_50m.geojson', encoding='utf8')); rings = []
for f in gj['features']:
    g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    for p in polys:
        r = p[0]; out = []
        for x, y in r:
            q = (round(x, 2), round(y, 2))
            if not out or out[-1] != q: out.append(q)
        if len(out) < 5: continue
        xs = [q[0] for q in out]; ys = [q[1] for q in out]
        if (max(xs) - min(xs)) * (max(ys) - min(ys)) < 0.02: continue          # specks
        flat = [v for q in out for v in q]
        rings.append([round(min(xs), 2), round(min(ys), 2), round(max(xs), 2), round(max(ys), 2), flat])
js = 'window.MAP=' + json.dumps(rings, separators=(',', ':')) + ';'
open('map.js', 'w', encoding='utf8').write(js)
print('rings', len(rings), 'points', sum(len(r[4]) // 2 for r in rings), 'map.js MB', round(len(js) / 1e6, 2))
