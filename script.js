//Date and time 
function updateDateTime() {
    const now = new Date();
    //to get date
    document.getElementById("date").textContent="Date - "+now.toLocaleDateString( 
        "en-IN",{
            day:'numeric',
            month:'long',
            year:'numeric'//instead of month in numbers it will be in words 
        });
    //to get time 
    document.getElementById("time").textContent = "Time - "+now.toLocaleTimeString("en-IN");
    }
updateDateTime();
setInterval(updateDateTime,1000); // Update every second so that the time is always current
// 
document.getElementById('add-btn').addEventListener('click', function() {
    const input = document.getElementById('input');
    const value = input.value.trim();
     const pri = document.querySelector('input[name="priority"]:checked');
    if(!pri){
        alert("Select the priority");
        return;
    }
    priority = pri.value;
    if(value==""){
        alert("Please enter a task");
        return;
    }
    else{
        listItem = document.createElement('li');
        listItem.textContent = value +" "+"-"+"'"+ priority+"'";
        document.getElementById('list').appendChild(listItem);
        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-btn';
        deleteButton.textContent = 'Done';
        listItem.appendChild(deleteButton);
    }
   
});

const list = document.getElementById('list');
list.addEventListener('click',function(event){
    if(event.target.classList.contains('delete-btn')){
        const listItem = event.target.parentElement;
        listItem.remove();
    }
})

document.getElementById('clear-btn').addEventListener('click', function(){
   
    list.innerHTML = '';
});


