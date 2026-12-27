import{readFileSync,writeFileSync,readdirSync}from'node:fs'
const f=readdirSync('/input')[0]
writeFileSync('/output/'+f.slice(0,-2)+'out',readFileSync('/input/'+f,'utf8').split('\n').map(x=>[...x].reverse().join('')).join('\n'))
