const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

let options = ["Prize 1","Prize 2","Prize 3","Prize 4","Prize 5","Prize 6"];
let startAngle = 0;
let arc = Math.PI / (options.length/2);
let spinTimeout = null;
let spinAngle = 0;
let spinTime = 0;
let spinTimeTotal = 0;

function drawWheel(){
    for(let i=0;i<options.length;i++){
        let angle = startAngle + i*arc;
        ctx.fillStyle = i%2==0?"#3498db":"#2ecc71";

        ctx.beginPath();
        ctx.arc(200,200,200,angle,angle+arc,false);
        ctx.arc(200,200,0,angle+arc,angle,true);
        ctx.fill();

        ctx.save();
        ctx.fillStyle="white";
        ctx.translate(200+Math.cos(angle+arc/2)*150,
                      200+Math.sin(angle+arc/2)*150);
        ctx.rotate(angle+arc/2);
        ctx.fillText(options[i],-20,0);
        ctx.restore();
    }
}

function spinWheel(){
    spinAngle = Math.random()*10+10;
    spinTime = 0;
    spinTimeTotal = Math.random()*3000+4000;
    rotateWheel();
}

function rotateWheel(){
    spinTime += 30;
    if(spinTime >= spinTimeTotal){
        stopRotateWheel();
        return;
    }
    let spinAngleStep = spinAngle - easeOut(spinTime,0,spinAngle,spinTimeTotal);
    startAngle += (spinAngleStep*Math.PI/180);
    ctx.clearRect(0,0,400,400);
    drawWheel();
    spinTimeout = setTimeout(rotateWheel,30);
}

function stopRotateWheel(){
    clearTimeout(spinTimeout);
    let degrees = startAngle*180/Math.PI + 90;
    let arcd = arc*180/Math.PI;
    let index = Math.floor((360 - degrees%360)/arcd);
    document.getElementById("result").innerHTML = options[index];
}

function easeOut(t,b,c,d){
    let ts=(t/=d)*t;
    let tc=ts*t;
    return b+c*(tc + -3*ts + 3*t);
}

drawWheel();
