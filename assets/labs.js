// Each experiment runs only while its lesson is open. Measurements are local demonstrations.
(() => {
  const en = document.documentElement.lang === 'en';
  const t = (fr,eng) => en ? eng : fr;
  const sheet = document.getElementById('sheet');
  function node(tag,text='') {
    const element = document.createElement(tag);
    element.textContent = text;
    return element;
  }
  function button(label,action) {
    const b = node('button',label);
    b.type = 'button'; b.onclick = action;
    return b;
  }
  function shuffled(items) {
    const array = [...items];
    for (let i=array.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [array[i],array[j]]=[array[j],array[i]];
    }
    return array;
  }
  function stroop(box) {
    const colors = ['#a42024','#194caa','#196838'];
    const names = t(['Rouge','Bleu','Vert'],['Red','Blue','Green']);
    const trials = shuffled(Array.from({length:12},(_,n)=>({color:n%3, conflict:n>=6})));
    const responses=[];
    const prompt = node('p');
    const stimulus = node('strong');
    stimulus.className='ink-stimulus';
    const controls=node('div'); controls.className='review-actions';
    let start=0;
    function next() {
      const trial=trials[responses.length];
      if (!trial) {
        controls.replaceChildren();
        stimulus.hidden=true;
        const mean = conflict => {
          const rows=responses.filter(r=>r.correct && r.conflict===conflict);
          return rows.length ? rows.reduce((sum,r)=>sum+r.ms,0)/rows.length : NaN;
        };
        const cost = Math.round(mean(true)-mean(false));
        const n=responses.filter(r=>r.correct).length;
        prompt.textContent=t(`${n}/12 réponses correctes. `,`${n}/12 correct responses. `) +
          (Number.isFinite(cost) ? t(`Coût moyen sur les essais corrects · ${cost} ms.`,`Mean cost on correct trials · ${cost} ms.`) : t('Il faut une réponse correcte dans chaque condition pour calculer le coût.','A correct answer in each condition is needed to calculate cost.'));
        controls.append(button(t('Recommencer','Run again'),()=>{box.replaceChildren();stroop(box);}));
        return;
      }
      prompt.textContent=t('Choisissez la couleur de l’encre.','Select the ink colour.')+` (${responses.length+1}/12)`;
      stimulus.style.color=colors[trial.color];
      stimulus.textContent=trial.conflict ? names[(trial.color+1+responses.length%2)%3] : '● ● ●';
      start=performance.now();
    }
    box.append(prompt,stimulus,controls);
    controls.append(button(t('Essayer les 12 essais','Try 12 trials'),()=>{
      controls.replaceChildren(...names.map((name,color)=>button(name,()=>{
        const trial=trials[responses.length];
        responses.push({correct:color===trial.color, conflict:trial.conflict, ms:performance.now()-start});
        next();
      })));
      next();
    }));
  }
  function recall(box) {
    const syllables=shuffled(['NIF','ZAB','KOV','TEB','FUP','DAX','VOM','PEK']).slice(0,5);
    let phase=0, attempts=[0,0];
    function study() {
      box.replaceChildren(node('p', t('Mémorisez l’ordre des cinq syllabes.','Learn the order of the five syllables.')),
        node('strong',syllables.join(' · ')),button(t('Masquer et rappeler','Hide and recall'),test));
    }
    function test() {
      const form=node('form');
      const label=node('label',t('Saisissez la série de mémoire, avec des espaces. ','Enter the sequence from memory, with spaces. '));
      const input=node('input'); input.required=true; input.autocomplete='off'; input.spellcheck=false;
      label.append(input); form.append(label,node('button',t('Comparer','Compare')));
      box.replaceChildren(form); input.focus();
      form.onsubmit=e=>{
        e.preventDefault(); attempts[phase]++;
        if (input.value.trim().toUpperCase().split(/\s+/).join(' ')!==syllables.join(' ')) {
          box.replaceChildren(node('p',t('La série diffère. Étudiez-la à nouveau pour atteindre le même critère.','The sequence differs. Study it again to reach the same criterion.')),button(t('Revoir la série','Study again'),study));
        } else if (phase===0) {
          phase=1;
          box.replaceChildren(node('p',t('Critère atteint. Comptez à rebours de trois en trois depuis 50, puis tentez le rappel différé.','Criterion reached. Count backwards from 50 in threes, then try delayed recall.')),button(t('Rappel différé','Delayed recall'),test));
        } else {
          box.replaceChildren(node('p',t(`Essais nécessaires · apprentissage ${attempts[0]}, réapprentissage ${attempts[1]}. Pour comparer avec l’étude historique, il faudrait contrôler le délai et multiplier les listes.`,`Attempts to criterion · learning ${attempts[0]}, relearning ${attempts[1]}. Comparison with the historical study would require controlling the delay and testing several lists.`)),
            button(t('Nouvelle série','New sequence'),()=>recall(box)));
        }
      };
    }
    study();
  }
  // Orthographic projection of a chiral solid with unequal arms along three axes.
  function rotation(box) {
    const cubes=[[0,0,0],[1,0,0],[0,1,0],[0,2,0],[0,0,1],[0,0,2],[0,0,3]];
    const reflected=Math.random()<0.5;
    const offset=60+Math.floor(Math.random()*4)*45;
    function draw(canvas,yaw,mirror) {
      const ctx=canvas.getContext('2d');
      const a=yaw*Math.PI/180;
      function project([x,y,z]) {
        x=(x-0.5)*(mirror?-1:1); y-=1; z-=1.5;
        const h=x*Math.cos(a)-z*Math.sin(a),d=x*Math.sin(a)+z*Math.cos(a);
        return [100+26*h,85-26*(y*0.86-d*0.5),0.5*y+0.86*d];
      }
      const faces=[];
      for(const cube of cubes) for(let axis=0;axis<3;axis++) for(const sign of [-1,1]){
        const neighbour=[...cube]; neighbour[axis]+=sign;
        if(cubes.some(c=>c.every((x,i)=>x===neighbour[i])))continue;
        const coords=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([u,v])=>{
          const p=[...cube]; p[axis]+=sign*.5;p[(axis+1)%3]+=u*.5;p[(axis+2)%3]+=v*.5;return project(p);
        });
        faces.push({coords,z:coords.reduce((n,p)=>n+p[2],0)/4,fill:['#839da9','#d7b877','#80a78e'][axis]});
      }
      ctx.clearRect(0,0,canvas.width,canvas.height);
      faces.sort((a,b)=>a.z-b.z);
      for(const face of faces){
        ctx.beginPath();face.coords.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
        ctx.fillStyle=face.fill;ctx.fill();ctx.strokeStyle='#34483f';ctx.stroke();
      }
    }
    const views=node('div');views.className='rotation-views';
    const left=node('canvas'), right=node('canvas');
    for(const c of [left,right]){c.width=200;c.height=160;views.append(c);}
    const label=node('label',t('Tourner la figure de droite ','Rotate the right-hand figure '));
    const slider=node('input');slider.type='range';slider.min='-180';slider.max='180';slider.value='0';label.append(slider);
    slider.oninput=()=>draw(right,35+offset+Number(slider.value),reflected);
    const status=node('output');
    const controls=node('div');controls.className='review-actions';
    for(const [name,choice] of [[t('Même objet','Same object'),false],[t('Objet miroir','Mirror object'),true]]) controls.append(button(name,()=>{
      status.textContent=(choice===reflected?t('Correct. ','Correct. '):t('À reprendre. ','Try again. '))+
        (reflected?t('Les trois bras de longueurs distinctes ont une orientation inversée.','The three unequal arms have reversed handedness.'):t('Une rotation aligne les trois bras sans réflexion.','A rotation aligns the three arms without reflection.'));
    }));
    controls.append(button(t('Nouvelle paire','New pair'),()=>rotation(box)));
    box.replaceChildren(node('p',t('Alignez les deux assemblages. Leurs bras ont des longueurs différentes.','Align the two assemblies. Their arms have different lengths.')),views,label,controls,status);
    draw(left,35,false);slider.oninput();
  }
  function parameter(box,type) {
    const label=node('label',type==='fusion'?t('Variance visuelle (degrés carrés) ','Visual variance (square degrees) '):t('Taux d’apprentissage α ','Learning rate α '));
    const input=node('input');input.type='range';input.min=type==='fusion'?'1':'0';input.max=type==='fusion'?'16':'1';input.step=type==='fusion'?'1':'0.05';input.value=type==='fusion'?'1':'0.2';label.append(input);
    const result=node('output');
    function update(){
      const v=Number(input.value);
      if(type==='fusion'){
        const weight=4/(4+v);
        result.textContent=t(`Variance visuelle ${v}. Poids visuel ${weight.toFixed(2)}. Position prédite ${(10*(1-weight)).toFixed(2)}°.`,`Visual variance ${v}. Visual weight ${weight.toFixed(2)}. Predicted position ${(10*(1-weight)).toFixed(2)}°.`);
      }else{
        let estimate=0.4;
        const history=[estimate];
        for(const reward of [1,1,0,0,1]){estimate+=v*(reward-estimate);history.push(estimate);}
        result.textContent=`α = ${v} · V = `+history.map(x=>x.toFixed(2)).join(' → ');
      }
    }
    box.append(node('p',type==='fusion'?t('Gardez le flash à 0°, le son à 10° et la variance auditive à 4. Modifiez la fiabilité du flash.','Keep the flash at 0°, sound at 10° and auditory variance at 4. Change flash reliability.'):t('Gardez les récompenses 1, 1, 0, 0, 1 et la valeur initiale 0,4. Modifiez α pour suivre les mises à jour.','Keep rewards 1, 1, 0, 0, 1 and initial value 0.4. Change α to trace the updates.')),label,result);
    input.oninput=update;update();
  }
  function mount(){
    const box=sheet.querySelector('[data-lab]');
    if(!box || box.childElementCount)return;
    const kind=box.dataset.lab;
    if(kind==='stroop')stroop(box);
    else if(kind==='recall')recall(box);
    else if(kind==='rotation')rotation(box);
    else parameter(box,kind);
  }
  window.addEventListener('hashchange',mount);mount();
})();
