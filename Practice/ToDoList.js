let tasks=[];

function addTask(task)
{
   tasks.push(task);
   console.log("Task Addes : ",task);
}

function removeTask(task)
{
    const index =tasks.indexOf(task);
    if(task!==-1)
    {
        tasks.splice(index,1);
        console.log("Task Deleted : ",task);
    }
    else
    {
        console.log("Task Not Found!!!");
    }
}
function showTask(task)
{
    console.log("All Task :");
    tasks.forEach((t,i)=>console.log(i+1+". "+t));
}

addTask("Learn Javascript");
addTask("Learn everything");
showTask();
removeTask("Learn Javascript");
showTask();