import{readFileSync,writeFileSync,readdirSync}from'node:fs'
const f=readdirSync('/input')[0],t=readFileSync('/input/'+f,'utf8'),x=t.endsWith('\n')?t.slice(0,-1):t
writeFileSync('/output/'+f.slice(0,-2)+'out',t?x.split('\n').map(l=>[...l].reverse().join('')).join('\n')+'\n':'')
