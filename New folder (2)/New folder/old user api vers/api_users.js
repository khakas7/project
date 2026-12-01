const API_URL = 'http://localhost:3000/'

function createUser(e){
    e.preventDefault();

    const form = document.getElementById('signupform');
    const formdata = new FormData(form);
    const data = Object.fromEntries(formdata.entries());

    console.log(data);

    fetch(API_URL+'createuser',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(data)
    })
    .then(resp=>resp.json())
    .then(resp=>{
        console.log(resp);
    })
    .catch(error=>{
        console.log(error)
    })
}

function updateUser(){
    fetch('API_URL+user/'+id,{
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

function deleteUser(){
    fetch('API_URL+user/'+id,{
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

function getUsers(){
    fetch('API_URL+users')
    .then(resp=>resp.json())
    .then(resp=>{
        console.log(resp);
        const tbllist = document.getElementById('tbllist');
        tbllist.innerHTML='';
        let newlist = ''; 

        resp.data.forEach(item =>{
            newlist +=`<tr>
                            <td>${idx+1}</td>
                            <td>${item.firstname}</td>
                            <td>${item.address}</td>
                            <td>${item.phone}</td>
                            <td>${item.email}</td>
                            <td>${item.gender}</td>
                            <td>${item.reporter}</td>
                            <td><button class="btn btn-danger">Delete</button></td>
                        </tr>`
        })
    })
    .catch(error=>{
        console.log(error)
    });
}