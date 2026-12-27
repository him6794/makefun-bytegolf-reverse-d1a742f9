import{readFileSync,writeFileSync,readdirSync}from'node:fs'
const f=readdirSync('/input')[0],t=readFileSync('/input/'+f,'utf8')
writeFileSync('/output/'+f.slice(0,-2)+'out',t?t.split('\n').map(l=>[...l].reverse().join('')).join('\n')+'\n':'')
