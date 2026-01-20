const fs = require('fs/promises');
const path = require('path');

const f1 = path.join(__dirname, 'data', 'file1.txt');
const f2 = path.join(__dirname, 'data', 'file2.txt');
const f3 = path.join(__dirname, 'data', 'file3.txt');


async function main(){
    const result = await fs.readFile(f1, {encoding: 'utf-8'});
    const result2 = await fs.readFile(f2, {encoding: 'utf-8'});

    const arr1 = result.split('\n');
    const arr2 = result2.split('\n');

    const res = arr1.concat(arr2);

    res.sort((a, b) => a - b);

    const finaldata = res.join('\n');
    await fs.writeFile(f3, finaldata,{encoding: 'utf-8'})
    //const result3 = await fs.readFile(f3, {encoding: 'utf-8'});
    console.log('write successfully');
    
}

main()