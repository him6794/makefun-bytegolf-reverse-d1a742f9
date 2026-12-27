import{readFileSync,writeFileSync,readdirSync}from'node:fs'
const i=process.env.MAKEFUN_INPUT_DIR??'/input',o=process.env.MAKEFUN_OUTPUT_DIR??'/output',f=readdirSync(i)[0],t=readFileSync(i+'/'+f,'utf8'),x=t.replace(/\n$/,'')
writeFileSync(o+'/'+f.slice(0,-2)+'out',t?x.split('\n').map(l=>[...l].reverse().join('')).join('\n')+'\n':'')
