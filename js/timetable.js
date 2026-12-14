let count = Number(sessionStorage.getItem("count"));
let target = Number(sessionStorage.getItem("target"));

function findNumber(id){
    for(let i=0; i<data.length; i++){
       let id_num = data[i].id;
       if (id_num == id){
        return data[i];
       }
    }
}

let list =[];

for(let a = 0; a<count; a++){
    let id = sessionStorage.getItem("id" + a);
    list[list.length] = findNumber(id);
}

// AI사용: 두 과목의 시간이 겹치는지 판정
function isOverlap(a, b){
    for(let i=0; i<a.slots.length; i++){
        for(let j=0; j<b.slots.length; j++){
            if( a.slots[i].dayIdx == b.slots[j].dayIdx
                && a.slots[i].startMin < b.slots[j].endMin
                && b.slots[j].startMin < a.slots[i].endMin ){
                return true;
            }
        }
    }
    return false;
}

let chosen = [];
let results = [];

function search(index, depth, sum){
    if(results.length >= 3){
        return;
    }
    if(sum == target){
        let copy = [];
        for(let i=0; i<depth; i++){
            copy[copy.length] = chosen[i];
        }
        results[results.length] = copy;
        return;
    }
    if(index == list.length || sum > target){
        return;
    }

    // 넣는 경우 - 겹치지 않고 같은 과목명이 아닐 때만
    let ok = true;
    for(let i=0; i<depth; i++){
        let other = list[chosen[i]];
        if( isOverlap(other, list[index]) || other.name == list[index].name ){
            ok = false;
        }
    }
    if(ok){
        chosen[depth] = index;
        search(index+1, depth+1, sum + list[index].credit);
    }

    // 안 넣는 경우
    search(index+1, depth, sum);
}

search(0, 0, 0);

// 결과 안내와 조합 버튼
let goalTitle = document.getElementById("goal-title");
let comboBtn = document.getElementById("combo-btn");
let resultMess = document.getElementById("result-mess");

goalTitle.textContent = "목표 " + target + "학점 조합";

// 내일 showCombo를 표 칠하기로 교체할 자리
function showCombo(n){
    let btns = comboBtn.querySelectorAll("button");
    for(let i=0; i<btns.length; i++){
        if(i == n){
            btns[i].setAttribute("class", "active");
        }
        else{
            btns[i].setAttribute("class", "");
        }
    }
    let names = [];
    for(let i=0; i<results[n].length; i++){
        names[names.length] = list[results[n][i]].name;
    }
    console.log("조합" + (n+1), names);


        // 1. 표 비우기
    let trs = document.querySelectorAll("#tt-body tr");
    for(let r=0; r<trs.length; r++){
        let tds = trs[r].querySelectorAll("td");
        for(let c=0; c<tds.length; c++){
            tds[c].textContent = "";
            tds[c].setAttribute("class", "");
        }
    }

    // 2. 조합 n의 과목마다, 슬롯마다, 9~17시 줄마다 확인
    for(let i=0; i<results[n].length; i++){
        let course = list[results[n][i]];

        for(let j=0; j<course.slots.length; j++){
            let s = course.slots[j];

            for(let h=9; h<=17; h++){

                let lo = h*60;
                if( s.startMin > lo ){
                    lo = s.startMin;
                }

                let hi = h*60+60;
                if( s.endMin < hi ){
                    hi = s.endMin;
                }

                if( hi - lo >= 30 ){
                    let td = trs[h - 9].querySelectorAll("td")[s.dayIdx];
                    td.textContent = course.name;
                    td.setAttribute("class", "course-" + (i+1));
                }
            }
        }
    }

    // 3. 정리 영역
    let sumTitle = document.getElementById("sum-title");
    let sumCredit = document.getElementById("sum-credit");
    let sumList = document.getElementById("sum-list");

    sumTitle.textContent = "조합"+ (n+1);
    let total = 0;
    let items = "";
    for(let i=0; i<results[n].length; i++){
        let course = list[results[n][i]];
        total += course.credit;
        items += '<li><span class="swatch course-' + (i+1) + '"></span>' + course.name + ' · ' + course.credit + '학점</li>';
    }
    sumCredit.textContent = "총 " + total + "학점";
    sumList.innerHTML = items;

}

if(results.length == 0){
    resultMess.textContent = "조건에 맞는 조합이 없습니다.";
    resultMess.style.color = "red";
}
else{
    let btns = "";
    for(let i=0; i<results.length; i++){
        btns += '<button onclick="showCombo(' + i + ')">조합' + (i+1) + '</button>';
    }
    comboBtn.innerHTML = btns;
    showCombo(0);
}
