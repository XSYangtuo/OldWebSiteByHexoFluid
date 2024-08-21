---
title: birthday
date: 2024-02-25
---
测试留言版

<!-- more -->

- 今天是我20岁生日！祝我生日快乐！
- 如果你有什么想说的，在这里留言！
- 生日结束啦！现在这里是测试留言版功能的地方！

<textarea placeholder="在此处输入留言，将被展示！" id="bmessage"></textarea><br>

<input type="text" placeholder="在此处输入署名！" id="bname"><br>
<button onclick="submitbmes()">点击提交！</button>
<div id="showMessage"></div>
<script>
var submitbmes;
window.addEventListener('load', function() {
    submitbmes = function(){
        let message = $("#bmessage").val()
        if(message.trim() == "") {alert("留言不能为空！");return;}
        let auname = $("#bname").val()
        if(auname.trim() == "") {alert("署名不能为空！");return;}
        var xmlhttp = new XMLHttpRequest();
        xmlhttp.onreadystatechange = function(){
            // alert(xmlhttp.responseText);
            if(xmlhttp.readyState ==4 && xmlhttp.status == 200) location.reload();
        }
        xmlhttp.open("POST","/node/messageBoard",true);
        xmlhttp.setRequestHeader("Content-type","application/json");
        xmlhttp.send(JSON.stringify({
            type:"birthday",
            auname:auname,
            message:message
        }));
        // location.reload();
    }
    var xmlhttpp = new XMLHttpRequest();
    xmlhttpp.onreadystatechange = function(){
        if(xmlhttpp.readyState ==4 && xmlhttpp.status == 200){
            let ress = JSON.parse(xmlhttpp.responseText).res;
            let addd = "";
            for(let nt of ress){
                addd +=("<hr>")
                for(let linei of nt.message.split("\n")){
                    addd+=("<p>"+linei+"</p>");
                }
                addd+=("<b>"+nt.auname+"写于"+new Date(nt.time).toLocaleString()+"</b>")
            }
            $("#showMessage").html(addd);
        }
    }
    xmlhttpp.open("GET","/node/messageBoard?type=birthday",true);
    xmlhttpp.send();
});
</script>

---

仅展示较新的留言
