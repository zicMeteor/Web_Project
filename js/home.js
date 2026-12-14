let ids = [];

function findNumber(id){

    for(let i=0; i<data.length; i++){
       let id_num = data[i].id;
       
       if (id_num == id){
        return data[i];
       }
    }
}

let addBtn = document.getElementById("addbtn");
let message = document.getElementById("message");
let number_id = document.getElementById("number-id");
let lectureList = document.getElementById("lecture-list")
let summary = document.getElementById("summary")

function redraw(){
    let rows = ""
    let total = 0;

    for(let i=0; i<ids.length; i++){
        let findnum = findNumber(ids[i])
        let times = ""

        for(let j=0; j<findnum.slots.length; j++){
            times += findnum.slots[j].day + " " + findnum.slots[j].text;+ " "
        }

        // AI사용
        let cells = [findnum.kind, findnum.dept, findnum.id, findnum.name, findnum.credit, times, findnum.room];
        rows += "<tr>"


        for (let k = 0; k < cells.length; k++) {
            rows += "<td>" + cells[k] + "</td>"
        }

        rows += "</tr>"
        total += findnum.credit
        
    }
    lectureList.innerHTML = rows
    summary.textContent = "입력한 과목 " + ids.length + "개 - 합계 " + total + "학점"
}
addBtn.addEventListener("click",function(){
    console.log("눌림");
    message.textContent = "";
    let numid = number_id.value;

    if(numid.length == 0){
        message.textContent = "강의번호를 입력하세요!";
        return ;
    }
    else if(findNumber(numid) == null){
        message.textContent ="없는 강의 번호입니다.";
        return ;
    }
})
