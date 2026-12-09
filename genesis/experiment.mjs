import {World} from './engine.mjs';
import {mkdirSync,writeFileSync} from 'node:fs';
const ticks=Number(process.argv[2]??1000);
const seeds=(process.argv[3]??'41,42,43').split(',').map(Number);
if(!Number.isSafeInteger(ticks)||ticks<1||ticks>100000||!seeds.length||seeds.some(s=>!Number.isSafeInteger(s)||s<1||s>4294967295)||new Set(seeds).size!==seeds.length)throw Error('Use integer ticks 1–100000 and distinct nonzero uint32 seeds');
const out=process.argv[4]??'runs';mkdirSync(out,{recursive:true});
const summary=[],rows=['seed,mutation,tick,population,plants,births_interval,deaths_interval,avg_generation,max_generation,live_lineages,dominant_fraction,mean_energy_fraction'];
for(const seed of seeds)for(const mutation of [true,false]){
  const opts={seed,initPop:100,maxPop:300,maxPlants:2200,autoReseed:false,retainLineage:true,mutation};
  const w=new World(opts);let last=0;
  for(let t=0;t<ticks&&w.pop>0;t++){
    w.step();
    const m=w.hist.at(-1);
    if(m&&m.tick!==last){last=m.tick;rows.push([seed,mutation,m.tick,m.pop,m.plants,m.births,m.deaths,m.avgGen,m.maxGen,m.lineages,m.dom,m.energy].join(','))}
  }
  const lineage=[...w.lineage.values()];
  const record={opts,requestedTicks:ticks,finalTick:w.tick,population:w.pop,extinct:w.pop===0,births:lineage.filter(r=>r.p).length,deaths:lineage.filter(r=>r.died).length,maxGeneration:w.records.maxGen};
  summary.push(record);
  writeFileSync(out+'/'+seed+'-'+(mutation?'evolving':'frozen')+'.json',JSON.stringify({record,lineage,checkpoint:w.serialize()}));
  console.log(JSON.stringify(record));
}
writeFileSync(out+'/summary.json',JSON.stringify(summary,null,2));
writeFileSync(out+'/timeseries.csv',rows.join('\n')+'\n');
