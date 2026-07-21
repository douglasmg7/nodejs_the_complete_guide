const fetchData = callback => {
    setTimeout(()=>{
        callback('Done');
    }, 400);
}

setTimeout(()=>{
    console.log('Timer is done!');
    fetchData(text => {
        console.log(text);
    });
}, 200);

console.log('Hello from sync code!');