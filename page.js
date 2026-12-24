// The page without the 3D: the cover picker, the quote email, the header. scene.js listens for "cover" and draws it on the chair.
(() => {
  const q = s => document.querySelector(s), CLOTH = { velvet: [['mustard', '#A2701F'], ['plum', '#5E2A48'], ['teal', '#1C5A5C']], leather: [['tan', '#A9622B'], ['oxblood', '#74211F'], ['black', '#2A2827']], vinyl: [['red', '#9E2A2A'], ['sea green', '#3A736D'], ['white', '#CFCCBF']], wool: [['grey', '#7F868D'], ['moss', '#5F7038'], ['rust', '#A8512F']], canvas: [['sand', '#C0AE84'], ['navy', '#2B3D63'], ['olive', '#6A6C40']] };
  const cap = s => s[0].toUpperCase() + s.slice(1), kb = q('.kinds'), cb = q('.cols'), sel = q('#cover'), mem = {}; let m = { kind: 'velvet', name: 'mustard' };
  const say = (k, n) => `${cap(n)} ${k}`;
  kb.insertAdjacentHTML('beforeend', Object.keys(CLOTH).map(k => `<label><input class="sr" type="radio" name="kind" value="${k}"${k === m.kind ? ' checked' : ''}>${cap(k)}</label>`).join(''));
  sel.innerHTML = Object.keys(CLOTH).map(k => `<optgroup label="${cap(k)}">${CLOTH[k].map(([n]) => `<option value="${k}|${n}">${say(k, n)}</option>`).join('')}</optgroup>`).join('');
  const cols = () => { cb.querySelectorAll('label,b').forEach(e => e.remove()); cb.insertAdjacentHTML('beforeend', CLOTH[m.kind].map(([n, h]) => `<label style="--c:${h}"><input class="sr" type="radio" name="col" value="${n}" aria-label="${cap(n)}"${n === m.name ? ' checked' : ''}></label>`).join('') + `<b aria-live="polite">${say(m.kind, m.name)}</b>`); };
  const set = (k, n) => { const c = CLOTH[k].find(x => x[0] === n) || CLOTH[k][0], same = k === m.kind; m = { kind: k, name: c[0], hex: c[1] }; mem[k] = c[0]; kb.querySelector(`[value=${k}]`).checked = true; if (same) { cb.querySelector(`[value="${c[0]}"]`).checked = true; cb.querySelector('b').textContent = say(k, c[0]); } else cols(); sel.value = `${k}|${c[0]}`; dispatchEvent(new CustomEvent('cover', { detail: m })); };
  cols(); sel.value = 'velvet|mustard';
  kb.addEventListener('change', e => set(e.target.value, mem[e.target.value])); cb.addEventListener('change', e => set(m.kind, e.target.value)); sel.addEventListener('change', () => set(...sel.value.split('|')));
  q('#form').addEventListener('submit', e => {
    e.preventDefault(); const t = q('[name=thing]:checked').value, c = say(m.kind, m.name).toLowerCase();
    location.href = `mailto:craigwills@xtra.co.nz?subject=${encodeURIComponent(`Quote for a ${t}`)}&body=${encodeURIComponent(`Hello Craig,\n\nI have a ${t} that ${q('#need').value}. I’m thinking of ${c}.\n\nIt’s kept at: (your suburb or street)\nA good time to call me: (time and number)\n\nCould I get a free quote? I’ll attach a photo.\n\nThank you`)}`;
    q('#note').textContent = 'There should be a draft open in your email app. A photo helps, if you can add one.';
  });
  const nav = q('.nav'), show = q('.show'), head = () => nav.classList.toggle('solid', show.getBoundingClientRect().bottom < innerHeight - 40); addEventListener('scroll', head, { passive: true }); head();
})();
