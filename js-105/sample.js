document.getElementById("demo").innerText="WELCOME TO JS SESSION";
        /*let x=10;
        let y=20;
        let sum=x+y;
        document.getElementById("demo").innerText="sum="+sum+"\n"+(x-y)+"\n"+(x*y)+"\n"+(x%y)+"\n"+(x/y);*/
        //let x=10,y=20;
       /* if(x>y){
            document.getElementById("demo").innerText="x is bigger than y";
        }else{
            document.getElementById("demo").innerText="y is bigger than x";
        }*/
       let x;
       prompt("enter x value:");
       let num=parseInt(x);
       if(num>0){
             document.getElementById("demo").innerText="is positive";
       }else if(num<0){
             document.getElementById("demo").innerText="is negative";
       }else{
             document.getElementById("demo").innerText="is zero";
       }