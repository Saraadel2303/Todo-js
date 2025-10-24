var inpu = document.getElementById("inputt");
var btn = document.getElementById("addBtn");
var bodyy = document.getElementById("addBody");

var tasks=[]

function runTask() {
    bodyy.innerHTML="";

    for (let i = 0; i < tasks.length; i++) {
       var row = document.createElement("tr")
       var checkCell = document.createElement("td")
       var checkeBox =  document.createElement("input")

       checkeBox.type="checkbox";
       checkCell.appendChild(checkeBox);
       row.appendChild(checkCell);

       
       var taskCell = document.createElement("td")
       taskCell.innerHTML = tasks[i];
       row.appendChild(taskCell)
       taskCell.style.textAlign = "center";
       taskCell.style.fontSize  = "20px";
       taskCell.style.color = "darkred";

       var deleteCell = document.createElement("td")
       var deleteImg = document.createElement("img");
       deleteImg.src = "img.jpg";
       deleteImg.alt = "Delete";
       deleteImg.style.width = "45px";
       deleteImg.style.cursor = "pointer";
      


       deleteImg.addEventListener("click" , function () {
        
        if (checkeBox.checked) {
            taskCell.style.textDecoration = "line-through";

            var indexCopy = i ;
            var taskCellCopy = taskCell;

            setTimeout(function () {

                var confirmDelete = confirm("Are you sure you want to delete this task?");
                if (confirmDelete) {
                  tasks.splice(indexCopy, 1);
                  runTask();
                } 
                else {
                  taskCellCopy.style.textDecoration = "none";
                }
              }, 300);
            } 
       })

       deleteCell.appendChild(deleteImg);
       row.appendChild(deleteCell);
       bodyy.appendChild(row);

     }  
    }

    btn.addEventListener("click" , function() {
      var newTask = inpu.value.trim()
      if (newTask !== "") {
        tasks.push(newTask)
        inpu.value = "" ;
        runTask()   
      }
    })