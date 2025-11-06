const fs = require('fs');
const content = 'HTML,CSS,Javascript,Typescript,MongoDB,Express.is,React.js,Node.js';

fs.writeFile('src.txt', content,(err) => {
    if (err) throw err;
    console.log('src.txt created and content added successfully');
});