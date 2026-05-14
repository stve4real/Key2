//XHR Object Method & Working With Text
// document.getElementById('button').addEventListener('click',loadData);

// function loadData(){

//  // create an XHRObject
//  const xhr = new XMLHttpRequest();

//  //OPEN 
//  xhr.open('GET','data.txt',true);

//  //optional - Used for spinners/loaders
//  xhr.onprogress = function(){
//     console.log('READYSTATE',xhr.readyState);
//  }

//  xhr.onload = function(){
//     console.log('READYSTATE', xhr.readyState);
//     if(this.status === 200){
//        // console.log(this.responseText);
//        document.getElementById('output').innerHTML=`<h1>
//        ${this.requestText}</h1>`
//     }
//  }
//  //only run when something goes wrong
//   xhr.onerror = function(){
//     //console.log('Request error...')
//   }
//  xhr.send();

 // readyState Value
 // 0: request not initialized
 //1: server connection estabilish
 //2: request received
 //3: processing request
 //4: request finished and respond is ready

 //HTTP Status 
 // 200: 'ok'
 //403: "forbidden"
 //404: "Not Found"
//}

//WORKING WITH AJAX & JSon

document.getElementById('button1').addEventListener
('click', loadCustomer);

document.getElementById('button2').addEventListener
('click', loadCustomer);


function loadCustomer(e){
    const xhr = new XMLHttpRequest();

    xhr.open('GET', ' customer.json',true);

    xhr.onload = function(){
        if(this.status === 2000) {
           // console.log(this.responseText);

          const customer = JSON.parse(this.responseText);
          const output = `   
            <ul>
            <li>ID: ${customer.id}</li>
             <li>Name: ${customer.name}</li>
              <li>Company: ${customer.company}</li>
               <li>Phone: ${customer.phone}</li>
            </ul>
          `;
          document.getElementById('customer').innerHTML = output;
        }
    }
    xhr.send();
}

//load 2

function loadCustomers(e){
    const xhr = new XMLHttpRequest();

    xhr.open('GET', ' customers.json',true);

    xhr.onload = function(){
        if(this.status === 2000) {
           // console.log(this.responseText);

          const customers = JSON.parse(this.responseText);

        customers.forEach(function(){

    
let output = '';
          output += `   
            <ul>
            <li>ID: ${customer.id}</li>
             <li>Name: ${customer.name}</li>
              <li>Company: ${customer.company}</li>
               <li>Phone: ${customer.phone}</li>
            </ul>
          `;
        });
          document.getElementById('customers').innerHTML = output;
        }
    }
    xhr.send();
}

