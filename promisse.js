const fetchData = callback => {
    const promise = new Promise((resolve, reject) =>{
        setTimeout(()=>{
            resolve('Done');
        }, 1400);
    });
    return promise;
}

setTimeout(()=>{
    console.log('Timer is done!');
    fetchData()
        .then(text=>{
            console.log(text);
            return fetchData();
        }).then(text2=>{
            console.log(text2);
        });
}, 200);

console.log('Hello from sync code!');