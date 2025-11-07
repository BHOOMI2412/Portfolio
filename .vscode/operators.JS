// // let a=30;
// // let b=20;
// // console.log("arithmatic operators");
// // console.log(a+b);
// // console.log(b-a);
// // console.log(a*b);
// // console.log(b/a);
// // console.log(a%b);

// // let x=5;
// // console.log("assignment");
// // x+=3
// // console.log("after +=:"+x );
// // x-=3
// // console.log("after -=:"+x );
// // x*=3
// // console.log("after *=:"+x );
// // x/=3
// // console.log("after /=:"+x );
  
// // let d=40;
// // let g=55;
// // console.log("comparison")
// // console.log(d>g);
// // console.log(d<g);
// // console.log(d>g);
// // console.log(d==g);
// // console.log(d===g);
// // console.log(d!=g);
// // console.log(d!==g);

// // let l=true;
// // let h=false;
// // console.log("logical");
// // console.log(l&&h);
// // console.log(l||h);
// // console.log(!h);

// // console.log("incre&decre");
// // let n=6
// // console.log(n++);
// // console.log(++n);
// // console.log(--n);
// // console.log(n--);
// // console.log(n);

// // console.log("conditional statts");
// // let age=28
// // if(age>=18)
// // {
// //     console.log("adult");
    
// // }


// // if(age>=18)
// // {
// //     console.log("adult");
    
// // }
// // else{
// //     console.log("child");
    
// // }

// // if(age<=60)
// // {
// //     console.log("senior");
    
// // }else if (age>=18 && age<=60) {
// //     console.log("adult");
    
    
// // }
// // else{
// //     console.log("child");
    
// // }


 let form= document.getElementById("storage")
 form.addEventListener("submit",(e)=>{
   e.preventDefault()

  let username=document.getElementById("username").value
//  console.log(username)
let password=document.getElementById("password").value


//   let obj={
//         username :username,
//         password:password
//  }
//     localStorage.setitem("users", JSON.stringify(obj));
//     console.log("username");
//     localStorage.getItem("users", JSON.stringify(obj));śśś
//     let arr=document.getelemen
    
//     console.log(obj)
    
// })

let obj1={
    username: username,
    password: password
}
// let arr=[]

// arr.push(obj1)
let jsobj=JSON.parse(localStorage.getItem("user1")) || []
jsobj.push(obj1)
 

localStorage.setItem("user1",JSON.stringify(jsobj))
let bhoomika=document.getElementById("bhoomika")
console.log("bhoomika")



 } )







