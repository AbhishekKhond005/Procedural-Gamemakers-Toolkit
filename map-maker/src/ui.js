const icons={
 scene:'M12 2l10 5v10l-10 5-10-5V7zM2 7l10 5 10-5M12 12v10',
 city:'M2 21V8h6v13M8 21V3h8v18M16 21V11h6v10M1 21h22M11 7h2M11 11h2M11 15h2M5 12v1M19 15v1',
 pointer:'M5 3l15 9-7 1-3 7z',
 land:'M3 16l5-10 7 2 5 10-9 2z M6 6h4v3H6z M14 6h3v3h-3z',
 road:'M8 3L3 21m13-18 5 18M12 3v4m0 3v4m0 3v4',
 house:'M2 11L12 3l10 8M5 9v12h14V9M10 21v-7h4v7',
 undo:'M9 5L3 11l6 6M3 11h12a6 6 0 016 6v2',
 redo:'M15 5l6 6-6 6m6-6H9a6 6 0 00-6 6v2',
 load:'M3 18V5h7l2 3h9v3M3 19l3-8h16l-3 8z',
 save:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 fit:'M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5',
 compass:'M12 2l7 19-7-5-7 5zM8 14h8',
 pen:'M4 20l1-5L17 3l4 4L9 19zM14 6l4 4',
 polygon:'M4 5h4v4H4zM16 4h4v4h-4zM10 16h4v4h-4zM8 7l8-1m2 2-5 8m-2 0L6 9',
 duplicate:'M9 9h12v12H9zM5 15H3V3h12v2',
 delete:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
 angle:'M21 19H3L17 4M13 19a10 10 0 00-3-7',
 close:'M5 5l14 14M5 19L19 5',
 next:'M9 5l7 7-7 7',help:'M9 8a3.2 3.2 0 116 2c-1 2-3 1-3 5m0 3v.5M22 12a10 10 0 11-20 0 10 10 0 0120 0'
}
export const $=id=>document.getElementById(id)
export const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
function button(id,k,label,title=label){
 return '<button type="button" id="'+id+'" aria-label="'+title+'" title="'+title+'">'+icon(k)+(label?'<span>'+label+'</span>':'')+'</button>'
}
export function init(){
 $('controls').innerHTML=`
 <div class="brand"><svg viewBox="0 0 32 32"><path d="M2 8l9-4 10 4 9-4v20l-9 4-10-4-9 4zM11 4v20M21 8v20"/></svg>Map Maker</div>
 <nav class="island" id="tools">
 ${button('city','city','City','Generate a district')}
 ${button('select','pointer','Select','Select & edit (V)')}
 ${button('land','land','Land','Draw land (L)')}
 ${button('roads','road','Roads','Road pencil (P)')}
 ${button('place','house','Houses','Open catalogue (H)')}
 </nav>
 <div id="actions" class="island">
 ${button('undo','undo','','Undo (Ctrl+Z)')}${button('redo','redo','','Redo (Ctrl+Y)')}
 <i></i>${button('load','load','','Open map (Ctrl+O)')}${button('save','save','Save','Save map (Ctrl+S)')}
 ${button('scene','scene','Scene','Open live Scene in World Maker. Shift-click for Safe preview')}
 <input type="file" id="file" accept=".json" hidden></div>
 <aside class="island" id="pane" hidden>
 <section id="landOptions"><h2>Landmass</h2>
 <div class="toggle">${button('polygon','polygon','Polygon')}${button('freehand','pen','Freehand')}</div>
 <p id="landHint"></p></section>
 <section id="roadOptions" hidden><h2>Road pencil</h2>
 <div class="toggle" id="roadMode">${button('roadPoints','road','Points')}${button('roadFreehand','pen','Freehand')}</div>
 <div id="roadList"></div>
 <label class="row">Width <span><input type="number" id="width" step=".5" min=".5" max="200"> m</span></label></section>
 <section id="catalogue" hidden><div class="row"><h2>Catalogue</h2><a href="../gable/index.html" target="_blank" rel="noopener">Gable ↗</a></div>
  <div class="row"><a href="../grove/index.html" target="_blank" rel="noopener">Grove ↗</a>
  <a href="../asset-maker/index.html" target="_blank" rel="noopener">Asset Maker ↗</a>
 <button id="importTree">Import tree JSON</button><input hidden type="file" multiple accept=".json" id="treeFiles"></div>
 <select id="group" aria-label="Asset type"></select>
 <label class="check" title="Include yards, parking and ramps when checking clearance and aligning plot edges"><input type="checkbox" id="lots">Reserve whole plots</label>
 <div id="cards"><p>Connecting to Gable…</p></div></section>
 </aside>
 <div id="stats"></div>
 <div id="camera">
 <div class="island column">${button('north','compass','','Reset north and tilt')}${button('fit','fit','','Fit map (F)')}</div>
 <div class="island column">${button('plus','plus','','Zoom in')}${button('minus','minus','','Zoom out')}</div>
 <button id="tilt" class="island" title="Cycle tilt or right-drag on the map">0°</button>
 ${button('help','help','','Controls (?)')}</div>
 <div id="scale"><span></span><div></div></div>
 <div id="reference"><canvas width="320" height="232"></canvas><span>House scale</span></div>
 <div id="toast" role="status" hidden></div>
 <div id="hint"></div>
 <div id="drawing" class="island" hidden><span id="measure"></span><button id="cancel">Cancel</button><button class="primary" id="finish">Finish</button></div>
 <div id="editing" class="island" hidden><span id="selectedName"></span>
 ${button('rotate','angle','','Rotate (R)')}${button('duplicate','duplicate','','Duplicate (Ctrl+D)')}${button('delete','delete','','Delete (Del)')}</div>
 <form id="degrees" class="island" hidden><label>Angle <input id="angle" type="number" step="any" required>°</label><button class="primary">Apply</button></form>
 <dialog id="district">
 <form id="cityForm">
 <div class="row"><h2>Generate a district</h2>${button('closeCity','close','','Close')}</div>
 <label>Street plan<select id="cityPlan">
 <option value="adaptive">Adaptive blocks</option><option value="classic">Classic grid</option>
 </select></label>
 <label id="cityDimensions">Block grid<span>
 <select id="cityColumns" aria-label="Columns">${[1,2,3,4,5,6].map(n=>`<option ${n===4?'selected':''}>${n}</option>`).join('')}</select>
 ×
 <select id="cityRows" aria-label="Rows">${[1,2,3,4,5,6].map(n=>`<option ${n===4?'selected':''}>${n}</option>`).join('')}</select>
 </span></label>
 <label>District size<select id="citySize">
 <option value="3">9 blocks</option><option value="4" selected>16 blocks</option><option value="5">25 blocks</option>
 </select></label>
 <label>Neighborhood<select id="cityTheme">
 <option value="mixed">Mixed · varies by seed</option><option value="commercial">Commercial street</option>
 <option value="works">Redevelopment</option><option value="residential">Residential</option>
 </select></label>
 <label>Neighborhood<select id="cityDensity">
 <option value="-0.18">Mostly suburban</option><option value="0" selected>Mixed</option><option value="0.2">Urban center</option>
 </select></label>
 <label>Metro<select id="cityTransit">
 <option value="auto">Automatic · rare on small maps</option>
 <option value="cross">Cross-city line</option><option value="off">No metro</option>
 </select></label>
 <label>Metro<select id="cityRail">
 <option value="ground">Street level (loop on 16+ blocks)</option>
 <option value="bridge">4 m curved line and boulevard bridge</option>
 <option value="high">Station and 7.2 m viaduct (25 blocks)</option>
 <option value="none">No metro</option>
 </select></label>
 <label>Seed<span><input id="citySeed" type="number" required min="0" max="4294967295" step="1">
 <button type="button" id="rollCity">Shuffle</button></span></label>
 <label class="check"><input type="checkbox" id="citySaved">Include my catalogue designs</label>
 <p id="cityNote" role="status">Undo restores your current map.</p>
 <button class="primary" id="createCity">Generate</button>
 </form>
 </dialog>
 <dialog id="guide"><div class="row"><h2>Controls</h2>${button('dismiss','close','','Close')}</div>
 <dl>
 <dt>Pan</dt><dd>Space + drag or middle drag</dd><dt>Zoom</dt><dd>Scroll at the cursor</dd>
 <dt>Tilt & turn</dt><dd>Right-drag · compass to reset</dd>
 <dt>Tools</dt><dd>V select · L land · P road · H houses</dd>
 <dt>Draw</dt><dd>Click points · double-click or Enter to finish</dd>
 <dt>Edit</dt><dd>Drag a point or shape. Double-click a segment to insert a point. Alt-click a point to remove it.</dd>
 <dt>Rotate</dt><dd>Drag the round handle or press R for degrees</dd>
 <dt>Snap</dt><dd>Hold Alt to move freely</dd>
 <dt>Duplicate</dt><dd>Ctrl+D, then click to place</dd>
 <dt>Delete</dt><dd>Del or Backspace</dd>
 <dt>Undo / redo</dt><dd>Ctrl+Z / Ctrl+Y</dd>
 <dt>Fit / cancel</dt><dd>F / Esc</dd></dl></dialog>`
}
let timer
export function notify(text){
 const n=$('toast');clearTimeout(timer);n.textContent=text;n.hidden=false
 timer=setTimeout(()=>n.hidden=true,3200)
}
export function textNode(parent,tag,text){
 const el=document.createElement(tag);el.textContent=text;parent.append(el);return el
}
