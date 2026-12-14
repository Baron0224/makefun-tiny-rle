a = require('fs'),a.writeFileSync(a.globSync('/input/*') [0].replace(/in/g,'out'),a.readFileSync(a.globSync('/input/*') [0], 'utf8').replace(/.*\n/,'').replace(/(.)\1*/g, b=> b.length + b[0]))
