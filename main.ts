import{readFileSync as r,writeFileSync as w,readdirSync as d}from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',F=d(I)[0],T=r(I+'/'+F,'utf8'),X=T.endsWith('\n')?T.slice(0,-1):T
const p=O+'/'+F.replace(/\.in$/,'')+'.out'
const y=T?X.split('\n').map(s=>[...s].reverse().join('')).join('\n')+'\n':''
w(p,y))
