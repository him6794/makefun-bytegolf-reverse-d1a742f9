import{readFileSync,writeFileSync,readdirSync}from'node:fs'
const f=readdirSync('/input')[0],t=readFileSync('/input/'+f,'utf8'),x=t.replace(/\n$/,'')
writeFileSync('/output/'+f.slice(0,-2)+'out',t?x.split('\n').map(l=>[...l].reverse().join('')).join('\n')+'\n':'')
