// Choose one footprint family from each size band during a batch.
const families=[
  [['Lane cottage',8.8,7.1,'cross'],['Long bungalow',9.7,6.3,'gable'],['Garden studio',8.2,7.7,'shed'],['Pocket courtyard',9.1,6.7,'flat','court']],
  [['Hillside ranch',12,8,'saltbox'],['Gabled farmhouse',10,9.7,'cross'],['Patio modern',11.9,7.9,'flat','court'],['Bay cottage',11.8,8.6,'hip','bay']],
  [['Ridge retreat',14,10,'gable'],['Courtyard ranch',14.5,9.5,'hip','court'],['Garden craftsman',13.6,10.6,'hip','bay'],['Deep farmhouse',12.8,11.3,'cross']],
  [['Orchard lodge',17,11.7,'gable','court'],['Low country estate',17.8,11.4,'saltbox','bay'],['Terrace villa',16.6,12,'hip','bay'],['Hipped homestead',16.4,12.2,'hip','court']]
]
const estates=[
  ['Two-story carriage house',13.8,10,'cross','bay','full'],
  ['Two-story terrace villa',15,9.8,'flat','court','terrace'],
  ['Two-story orchard manor',14.6,10.1,'hip',null,'offset']
]

registerHouseType({
  number:1, slug:'suburban', name:'Suburban', count:4,
  // Measure the living space independently of optional parking.
  area:p=>p.blocks.reduce((sum,b)=>sum+(b.name==='Garage'?0:b.w*b.d),0),
  viable(p){
    if(!['gable','cross','hip','flat','saltbox','shed'].includes(p.roofForm))return false
    if(p.roofForm==='shed'&&p.d>8.5)return false
    if(p.w/p.d>1.65||p.d<6||p.garage>p.w*.5)return false
    let edge=-p.w/2
    for(const [start,end] of p.intervals){
      if(start-edge>10)return false
      edge=end
    }
    if(p.w/2-edge>10)return false
    return p.partitionGuides.every(level=>level.front&&level.back)
  },
  exits(p,plot){
    const depth=(plot[1]-p.d)/2-p.setback
    const backDoor=depth>=5&&(p.w*p.d>=90||!!p.yard.shed)
    // The second estate shed is behind the house on the non-garage side.
    // Its own service entrance is useful only if the patio is on the far side.
    const clearance=(plot[0]-p.w-p.garage)/2
    const sideDoor=backDoor&&!!p.estateSheds&&clearance>=2&&Math.sign(p.yard.door)===Math.sign(p.entry)
    return {backDoor,sideDoor}
  },
  finish(p){
    for(const o of p.holes){
      if(o.kind==='door'&&o.face==='front'&&p.doorStyle==='glass'&&p.w>=12)
        o.motion=p.entry>0?'slide-left':'slide-right'
      if(o.kind==='door'&&o.face!=='front')o.style=o.face==='back'?'glass':'flush'
      if(o.kind==='window'){
        if(o.room==='bathroom')o.style='picture'
        else if(o.face==='front'&&p.pictureWindow&&o.w>2)o.style='picture'
      }
    }
    // Local X offsets measured from each floor centre. Back-wall U runs right to left.
    p.partitionGuides=p.blocks.filter(b=>b.name==='Main'||b.base).map(b=>{
      function cuts(face){
        const spans=p.holes.filter(o=>o.block===b.name&&o.face===face)
          .map(o=>[face==='front'?o.u:-o.u,o.w/2])
        if(!b.base&&face==='front')for(const [l,r] of p.intervals)spans.push([(l+r)/2,(r-l)/2])
        // Find balanced room widths with at least 15 cm of solid wall on either side.
        const positions=[]
        for(let x=-b.w/2+2.8;x<=b.w/2-2.8;x+=.1)
          if(spans.every(([u,r])=>Math.abs(x-u)>=r+.15))positions.push(x)
        function divide(start,n){
          const target=(b.w/2-start)/n
          if(target<2.8-1e-6||target>6)return null
          if(n===1)return []
          for(const x of positions.filter(x=>x-start>=2.8-1e-6&&x-start<=6)
            .sort((x,y)=>Math.abs(x-start-target)-Math.abs(y-start-target))){
            const rest=divide(x,n-1)
            if(rest)return [x,...rest]
          }
          return null
        }
        for(let n=Math.floor(b.w/2.8);n>=2;n--){
          const result=divide(-b.w/2,n)
          if(result)return result
        }
        return null
      }
      return {block:b.name,front:cuts('front'),back:cuts('back')}
    })
  },
  plan({slot:i,random:r,batchRandom:b,seed}) {
    // Shuffle whole sets so a batch never rolls four copies of a choice.
    function shuffle(values){
      for(let j=values.length-1;j>0;j--){
        const k=Math.floor(b()*(j+1))
        ;[values[k],values[j]]=[values[j],values[k]]
      }
      return values
    }
    // Mix adjacent seeds before drawing batch-wide choices.
    let mixed=Math.floor(b()*4294967296)
    const roll=()=>{
      mixed=(mixed+0x9e3779b9)|0
      let value=Math.imul(mixed^(mixed>>>16),0x21f0aaad)
      value=Math.imul(value^(value>>>15),0x735a2d97)
      return ((value^(value>>>15))>>>0)/4294967296
    }
    const select=items=>items[Math.floor(roll()*items.length)]
    const cottage=roll()<.5?-1:1,ranch=roll()<.5?-1:1
    const side=[cottage,ranch,-cottage,-ranch][i]
    const colors=shuffle([
      ['#bdab89','#795748','#dfd7c2','#935747','#635047'],
      ['#90a79b','#53565c','#ded8c8','#9c594c','#415856'],
      ['#c5baa1','#485956','#e0daca','#965642','#475958'],
      ['#7897ab','#454c55','#dfd8c8','#ae8251','#3f525c'],
      ['#bb9780','#605654','#dfd4c0','#4e766f','#4c5657'],
      ['#aaa1a2','#514f52','#ded7c5','#854e4f','#4b525e']
    ])[i]
    const sheds=shuffle(['gable','studio','barn'])
    const estate=i===3&&roll()<.34
    const [title,width,depth,roofForm,footprint,upper]=select(estate?estates:families[i])
    const shedChance=roll(), parkingChance=roll()
    const setback=i===0&&shedChance<.33?4.35:0
    const shed=!estate&&(setback||shedChance>.57)?sheds[0]:null
    const estateSheds=estate?[sheds[0],sheds[1]]:null
    const frontEstateShed=estate&&roll()<.48
    const patio=shuffle(['pergola','canopy','deck','veranda'])[i]
    const rearSide=shuffle([-1,1,-1,1])[i]
    const roundWindow=shuffle([true,true,false,false])[i]
    const w=width+r()*.55, d=depth+r()*.5
    const garage=!setback&&!frontEstateShed&&parkingChance>[.79,.51,.5,.38][i]?(i>=2&&w>=13&&parkingChance>.7?6.5:3.9):0
    const entry=side*Math.min(w/2-(i===3&&!estate?4.85:1.94),w*(.17+r()*(i>=2?.085:.18))), wing=-side*(w/2-2.11)
    return {
      fenceStyle:w>=13?(seed&1?'iron':'cedar'):(seed&1?'rail':'picket'),
      doorStyle:shuffle(['classic','craftsman','flush','plank','glass'])[i],
      windowStyle:shuffle(['sash','grid','casement','transom'])[i],
      garageStyle:roofForm==='flat'?'glass':select(['panelled','slatted']),
      pictureWindow:i>=2,colors,roundWindow,parking:garage?'garage':'none',
      setback, roofForm, upper, title,
      estateSheds,frontEstateShed,
      yard:{door:rearSide*w*(.09+r()*.05),shed,patio},
      w,d,pitch:.42+r()*.19,
      entry, entryDepth:footprint==='court'?2.65+r():1.2+r()*1.2,
      bay:footprint==='bay'||footprint==='court'&&i>0?{x:wing,w:3.9,depth:footprint==='court'?2.8+r():1.3+r()}:null,
      garage, parkingSide:-side, garageDepth:i===3?1.1:.6,
      dormers:[],
      chimney:r()>.23, shutters:r()>.28, awning:i===0||r()>.78, porch:i===1||i===3||r()>.67
    }
  }
})


