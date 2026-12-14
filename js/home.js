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
let lectureList = document.getElementById("lecture-list");
let summary = document.getElementById("summary");
let resetBtn =document.getElementById("reset-btn");

let makeBtn = document.getElementById("make-btn");
let target = document.getElementById("target");

function redraw(){
    let rows = ""
    let total = 0;

    for(let i=0; i<ids.length; i++){
        let findnum = findNumber(ids[i])
        let times = ""

        for(let j=0; j<findnum.slots.length; j++){
            times += findnum.slots[j].day + " " + findnum.slots[j].text+ " ";
        }
        let cells = [findnum.kind, findnum.dept, findnum.id, findnum.name, findnum.credit, times, findnum.room];
        rows += "<tr>";


        for (let k = 0; k < cells.length; k++) {
            rows += "<td>" + cells[k] + "</td>";
        }

        rows += "</tr>"
        total += findnum.credit
        
    }
    lectureList.innerHTML = rows;
    summary.textContent = "입력한 과목 " + ids.length + "개 - 합계 " + total + "학점";
}

// 강의번호 추가 버튼
addBtn.addEventListener("click",function(){
    console.log("눌림");
    message.textContent = "";
    let numid = number_id.value;

    if(numid.length == 0){
        message.textContent = "강의번호를 입력하세요!";
        message.style.color ="red";
        return ;
    }
    else if(findNumber(numid) == null){
        message.textContent ="없는 강의 번호입니다.";
        message.style.color = "red";
        return ;
    }


    for(let i=0; i< ids.length; i++){
        if( ids[i] == numid ){
            message.textContent = " 강의 번호가 중복됩니다. ";
            message.style.color = "red";
            return ;
        }
    }

    ids[ids.length] = numid;    
    redraw();                    
    number_id.value = "";        
})

makeBtn.addEventListener("click", function() {
    message.textContent = "";
    let goal = Number( target.value );

    if ( !( goal > 0 ) ) {
        message.textContent = "올바른 학점을 입력하세요";
        message.style.color = "red";
        return ;
    }


    // AI사용
    //조합버튼 누르면 이동
    sessionStorage.setItem("count", ids.length);
    for(let i=0; i<ids.length; i++){
        sessionStorage.setItem("id" + i, ids[i]);
    }
    sessionStorage.setItem("target", goal);
    location.href = "timetable.html";
})

// 리셋 버튼
resetBtn.addEventListener("click", function() {
    ids = [];
    redraw();
});

