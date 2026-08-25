let d=new Date();

function show(){
  let y=d.getFullYear(),m=d.getMonth();
  let first=new Date(y,m,1).getDay();
  let last=new Date(y,m+1,0).getDate();

  title.innerText=d.toLocaleString("default",
    {month:"long"})+" "+y;

  calendar.innerHTML="";

  for(let i=0;i<first;i++)
    calendar.innerHTML+="<div></div>";

  for(let x=1;x<=last;x++){
    let t=new Date();
    let c=x==t.getDate()&&m==t.getMonth()&&y==t.getFullYear()
      ?"day today":"day";

    calendar.innerHTML+=`<div class="${c}">${x}</div>`;
  }
}

function change(x){
  d.setMonth(d.getMonth()+x);
  show();
}

function today(){
  d=new Date();
  show();
}

function dark(){
  document.body.classList.toggle("dark");
}

function addEvent(){
  let e=prompt("✨ Event name:");
  if(e) alert("Event added: "+e);
}

show();