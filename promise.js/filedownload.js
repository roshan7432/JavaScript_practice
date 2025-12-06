const download = new Promise((resolve,reject)=>
{
    setTimeout(()=>
    resolve("Download Complete"),3000);
});
download.then(msg=>console.log(msg));