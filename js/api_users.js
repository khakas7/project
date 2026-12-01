const API_URL = 'http://localhost:3000/';

function createUsers(e){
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
    .then(response=>response.json())
    .then(response=>{
        console.log('msg', response);
        if(response.token){
            // localStorage('token', response.token);
            window.location.href='dashboard.html';
        }else{
            window.alert(response.error.message)
        }
    })
    .catch(error=>{
        console.log(error.message)
        window.alert(error.message)
    })
}

function createUsers(e){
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
    .then(response=>response.json())
    .then(response=>{
        console.log(response);
    })
    .catch(error=>{
        console.log(error)
    })
}

function updateUsers(id){
    fetch(API_URL+'user/'+id,{
        method:'PUT',
        headers:{'Content-Type':'application/json'},
        body:{}
    })
    .then(response=>response.json())
    .then(response=>{
        console.log(response);
    })
    .catch(error=>{
        console.log(error)
    })
}

function deleteUsers(id){
    fetch(API_URL+'user/'+id,{
        method:'DELETE',
        headers:{'Content-Type':'application/json'},
        body:{}
    })
    .then(response=>response.json())
    .then(response=>{
        console.log(response);
    })
    .catch(error=>{
        console.log(error)
    })
}

function getUsers(){
    fetch(API_URL+'users')
    .then(response=>response.json())
    .then(response=>{
        console.log(response);
        const tbllist = document.getElementById('tbllist');
        tbllist.innerHTML='';
        let newlist = '';

        response.data.forEach((item,idx) => {
            newlist += `
            <tr>
          <td>${idx+1}</td>
          <td>${item.firstname}</td>
          <td>${item.address}</td>
          <td>${item.phone}</td>
          <td>${item.email}</td>
          <td>${item.gender}</td>
          <td>${item.role}</td>
          <td><button class="btn btn-danger">Delete</button></td>
        </tr>`;
        });
        tbllist.innerHTML = newlist;
    })
    .catch(error=>{
        console.log(error)
    })
}