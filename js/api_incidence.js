const API_URL = 'http://localhost:3000/';

function createIncidence(){
    fetch(API_URL+ 'incidence',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:{}
    })
    .then(resp=>resp.json())
    .then(resp=>{
        console.log(resp);
    })
    .catch(error=>{
        console.log(error)
    })
}

function updateIncidence(){
    fetch(API_URL+ 'incidence/'+id,{
        method:'PUT',
        headers:{'Content-Type':'application/json'},
        body:{}
    })
    .then(resp=>resp.json())
    .then(resp=>{
        console.log(resp);
    })
    .catch(error=>{
        console.log(error)
    })
}

function deleteIncidence(){
    fetch(API_URL+ 'incidence/'+id,{
        method:'DELETE',
        headers:{'Content-Type':'application/json'},
        body:{}
    })
    .then(resp=>resp.json())
    .then(resp=>{
        console.log(resp);
    })
    .catch(error=>{
        console.log(error)
    })
}

function getIncidence(){
    fetch(API_URL+ 'incidence')
    .then(resp=>resp.json())
    .then(resp=>{
        console.log(resp);
    })
    .catch(error=>{
        console.log(error)
    })
}