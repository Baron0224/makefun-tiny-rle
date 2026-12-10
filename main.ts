import q from"fs";let z=q.globSync("/input/*")[0];
q.writeFile(z.replace(/in/g,"out"),(q.readFileSync(z)+"").replace(/^.*\n|(\w)\1*/g,(m,c)=>c?m.length+c:""),w=>0)