document.getElementById('add-btn').addEventListener('click', function() {
    const input = document.getElementById('input');
    const value = input.value.trim();
    if(input==" "){
        alert("Please enter a task");
        return;
    }
    else{
        listItem = document.createElement('li');
        listItem.textContent = value;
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