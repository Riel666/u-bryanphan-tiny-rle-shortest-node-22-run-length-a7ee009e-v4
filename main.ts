r=require('fs'),[i]=r.readdirSync(p='/input/')
r.writeFileSync('/output/'+i.replace('.in','.out'),(r.readFileSync(p+i)+'').replace(/^.*\n|(.)\1*/g,(i,p)=>p?i.length+p:''))
