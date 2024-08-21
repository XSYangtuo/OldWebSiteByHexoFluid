function GetQueryString(name){//From CSDN

     var reg = new RegExp("(^|&)"+ name +"=([^&]*)(&|$)");

     var r = window.location.search.substr(1).match(reg);

     if(r!=null)return  unescape(r[2]); return null;

}
function randomArrayValue(arr,exceptValue = -1){//exceptValue 可为索引，数组元素数组
    if(exceptValue == -1)
        return arr[Math.floor(Math.random()*arr.length)];
    let idx = Math.floor(Math.random()*arr.length);
    while(exceptValue.indexOf(idx) != -1 || exceptValue.indexOf(arr[idx]) != -1){
        idx = Math.floor(Math.random()*arr.length);
    }
    return arr[idx];
}
Styles = {
    fulilian:{
        name:"《葬送的芙莉莲》",
        imgs:["/img/fulilian/fulilian2.png","/img/fulilian/fulilian3.png","/img/fulilian/fulilian4.png","/img/fulilian/fulilian.png"],
        words:["所谓的魔法，就是想象的世界。无法想象的事情是无法用魔法实现的。",
            "那个魔法的准确度是99%哦，正是有伟大的魔法使能看穿剩下的那1%。",
            "辛美尔，你在给芙莉莲带戒指的那30秒里你想的是自己那短暂的一生和汹涌的爱意还是她漫长的一生和懵懂的心。",
            "原来我需要的只是决心而已， 拼命积累练就的本领绝对不会辜负自己。",
            "动手。"
            ],
        littleMan:{
            manImage:["/img/fulilian/fufu.png","/img/fulilian/fufu2.png"],
            manSize:["5vw","8vw"]
        }
    },
    qian:{
        name:"《千与千寻》",
        imgs:["/img/qian/qianandlong.jpg","/img/qian/qiandianche.jpg","/img/qian/qianxun.png"],
        words:["我只能送你到这里了，剩下的路你要自己走，不要回头。",
            "不能吃的太胖，不然会被杀掉的",
            "曾经发生的事绝不可能忘记，只是暂时想不起来而已。",
            "“我要一直走吗？”<br/> “是的，别回头” <br/>“那我们还会再相遇吗？”<br/> “会的” <br/>“在哪”<br/> “另一个地方”"
        ],
        littleMan:{
            manImage:["/img/qian/noFace.png","/img/qian/noFace2.png"],
            manSize:["4vw","7.5vw"]
        }
    },
    titan:{
        name:"《进击的巨人》",
        imgs:["/img/titan/titan2000years.jpg","/img/titan/titangirl.png","/img/titan/titan3person.png"],
        littleMan:{
            manImage:["/img/titan/alan.png","/img/titan/alan2.png"],
            manSize:["15vw","8vw"]
        }
    }
}
var nowStyle = randomArrayValue(Object.keys(Styles));
if(Styles[GetQueryString("style")]) nowStyle = GetQueryString("style");
var nowImg = randomArrayValue(Styles[nowStyle].imgs);
var nowWords = "test";
$("#banner").css("background","url(\""
    +nowImg+
    "\") center center / cover no-repeat");
function typingwordsChange(){
    var xmlhttp = new XMLHttpRequest();
    xmlhttp.onreadystatechange = function(){
        if(xmlhttp.readyState ==4 && xmlhttp.status == 200){
            $(".typed-cursor").remove();
            /*nowWords = randomArrayValue(Styles[nowStyle].words,[nowWords]);*/
            Fluid.plugins.typing(xmlhttp.responseText);
            finishTyping=1;
        }
    }
    xmlhttp.open("GET","/node/wordstyping?book="+nowStyle.toLowerCase(),true);
    xmlhttp.send();
}
var timer = undefined;
function backgroundChange(){
    let opacity = 1; // 初始不透明
    let adder = -0.08;
    if(timer) clearInterval(timer);
    timer = setInterval(function() {
        if(adder>0 && opacity >0.8) {//结束
            $("#banner").css("opacity",1);
            // setInterval(function(){
            //     if($(".typed-cursor--blink").length > 0 && finishTyping == 1) {
            //         setTimeout(typingwordsChange,3000);
            //         finishTyping=0;
            //     }
            // },1000);
            clearInterval(timer);
            timer = undefined;
            setTimeout(()=>{
                backgroundChange();
            },5000);
            return;
        }
        nowImg = randomArrayValue(Styles[nowStyle].imgs,[nowImg]);
        if (adder < 0 && opacity <= 0.3) { // 反向
            $("#banner").css("background","url(\""+nowImg+"\") center center / cover no-repeat");
            adder = 0.08;
        }
        $("#banner").css("opacity",opacity);
        opacity += adder; 
    }, 100); 
}
$("#subtitle").css("color","#FFF");
setTimeout(backgroundChange,5000+Math.floor(3000*Math.random()));
setInterval(function(){
    if($(".typed-cursor--blink").length > 0 && finishTyping == 1) {
        setTimeout(typingwordsChange,6000);
        finishTyping=0;
    }
},1000);
var finishTyping = 1;

//加小人
function movingLittleMan(el,nowX,nowY,leftImg,rightImg,targetPoint=undefined){
    if(targetPoint == undefined) {
        if(Math.random()>0.5) {
            setTimeout(()=>{
                movingLittleMan(el,nowX,nowY,leftImg,rightImg,targetPoint)
            },1000)
            return;
        }
        //1/Math.sqrt(2*Math.PI*0.01)*Math.pow(Math.E,-Math.pow(Math.random()-nowX,2)/2/0.0001),
        targetPoint = {
            x:nowX-0.2+0.4*Math.random(),
            y:nowY-0.2+0.4*Math.random()
        }
        // console.log(targetPoint,nowX,nowY)
    }
    el.attr("src",targetPoint.x>nowX?rightImg:leftImg)
    if(Math.abs(targetPoint.x-nowX)<0.01||Math.abs(targetPoint.y-nowY)<0.01||
    Math.abs(nowX-0.5)>=0.5||Math.abs(nowY-0.5)>=0.5) {
        targetPoint =undefined;
        nowX = Math.min(Math.max(0.02,nowX),0.98)
        nowY = Math.min(Math.max(0.02,nowY),0.98)
    }else if(el.attr("haveHover") != "1"){
        nowX+=(targetPoint.x>nowX?1:-1)*0.01;
        nowY+=(targetPoint.y>nowY?1:-1)*0.01;
    }
    el.css({
        "top":nowY*100+"%",
        "left":nowX*100+"%"
    })
    setTimeout(()=>{
        movingLittleMan(el,nowX,nowY,leftImg,rightImg,targetPoint)
    },100)
}
function initStyleMan(styleId){
    let imid = styleId+"Style";
    let top = 10+Math.floor(Math.random()*70);
    let left = 10+Math.floor(Math.random()*70);
    let lmjson = Styles[styleId].littleMan;
    $(".full-bg-img:first").append("<img id=\""+imid+"\">")
    $("#"+imid).attr("src",lmjson.manImage[0]).css({
        "position":"fixed",
        "width":lmjson.manSize[0],
        "height":lmjson.manSize[1],
        "top":top+"%",
        "left":left+"%",
        "z-index":"10000"
    })
    $("#"+imid).hover(()=>{
        $("#"+imid).attr("haveHover","1");
    },()=>{
        $("#"+imid).attr("haveHover","0");
    })
    $("#"+imid).click(()=>{
        nowStyle = styleId;
    })
    movingLittleMan($("#"+imid),left/100,top/100,lmjson.manImage[0],lmjson.manImage[1]);
}

initStyleMan("qian");
initStyleMan("fulilian");
initStyleMan("titan")
console.log(` __  ________   __                _          
 \\ \\/ / ___\\ \\ / /_ _ _ __   __ _| |_ _   _  ___  
  \\  /\\___ \\\\ V / _\` | '_ \\ / _\` | __| | | |/ _ \\ 
  /  \\ ___) || | (_| | | | | (_| | |_| |_| | (_) |
 /_/\\_\\____/ |_|\\__,_|_| |_|\\__, |\\__|\\__,_|\\___/ 
                            |___/                `);