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
console.log(list, target);
