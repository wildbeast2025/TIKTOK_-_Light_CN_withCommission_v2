
const rates={GBP:9.0,EUR:7.8,JPY:0.048};
function login(){const v=document.getElementById('pass').value;if(v==='8888'){document.getElementById('auth').style.display='none';}else{document.getElementById('msg').innerText='授权码错误';}}
function sym(s){return s==='GBP'?'£':s==='EUR'?'€':'¥';}
const jp={normal:[{max:1,p:530,kg:200},{max:2,p:520,kg:240},{max:5,p:510,kg:290},{max:10,p:500,kg:295},{max:20,p:500,kg:320},{max:30,p:500,kg:325}],
special:[{max:1,p:535,kg:330},{max:2,p:520,kg:435},{max:5,p:510,kg:440},{max:10,p:500,kg:465},{max:20,p:500,kg:505},{max:30,p:500,kg:505}],
sensitive:[{max:1,p:535,kg:330},{max:2,p:520,kg:435},{max:5,p:510,kg:440},{max:10,p:500,kg:465},{max:20,p:500,kg:505},{max:30,p:500,kg:505}]};
function shipCost(site,type,w){
 if(site==='JPY'){let arr=jp[type];let t=arr.find(x=>w<=x.max)||arr[arr.length-1];return t.p+t.kg*w;}
 if(site==='GBP'){return 1.86+5.1*w;}
 if(site==='EUR'){return 3.3+4.1*w;}
 return 0;
}
function calcForward(){
 const s=document.getElementById('site').value;
 const t=document.getElementById('type').value;
 const cost=parseFloat(document.getElementById('cost').value)||0;
 const w=parseFloat(document.getElementById('weight').value)||0;
 const m=parseFloat(document.getElementById('profit').value)/100||0;
 const ad=parseFloat(document.getElementById('adcost').value)||0;
 const c=parseFloat(document.getElementById('commission').value)/100||0;
 const r=parseFloat(document.getElementById('returnRate').value)/100||0;
 const ship=shipCost(s,t,w);const rmb=rates[s];const shipCNY=ship*rmb;
 const total=cost+shipCNY+ad;
 const sell=(total/(1-(m+c+r)))/rmb;
 let html='<h3>建议售价：'+sym(s)+sell.toFixed(1)+'</h3><p>折合人民币：￥'+(sell*rmb).toFixed(1)+'</p>';
 html+=shipTable(s,t,w,ship,rmb);
 document.getElementById('result').innerHTML=html;
}
function calcReverse(){
 const s=document.getElementById('site').value;
 const t=document.getElementById('type').value;
 const sell=parseFloat(prompt('请输入售价('+s+')：'))||0;
 const w=parseFloat(document.getElementById('weight').value)||0;
 const cost=parseFloat(document.getElementById('cost').value)||0;
 const ad=parseFloat(document.getElementById('adcost').value)||0;
 const c=parseFloat(document.getElementById('commission').value)/100||0;
 const r=parseFloat(document.getElementById('returnRate').value)/100||0;
 const ship=shipCost(s,t,w);const rmb=rates[s];const shipCNY=ship*rmb;
 const revenue=sell*rmb*(1-c-r);
 const profit=revenue-(cost+shipCNY+ad);
 let html='<h3>净利润：￥'+profit.toFixed(1)+'</h3><p>净利润率：'+(profit/revenue*100).toFixed(1)+'%</p>';
 html+=shipTable(s,t,w,ship,rmb);
 document.getElementById('result').innerHTML=html;
}
function shipTable(site,type,w,shipLocal,rmb){
 let base='当前汇率：1 '+site+' = '+rmb.toFixed(3)+' RMB';
 let fix,kg;if(site==='JPY'){let arr=jp[type];let t=arr.find(x=>w<=x.max)||arr[arr.length-1];fix=t.p;kg=t.kg;}
 else if(site==='GBP'){fix=1.86;kg=5.1;}else{fix=3.3;kg=4.1;}
 let weightFee=kg*w;
 let h='<div><strong>运费明细</strong><br>'+base+'<table><tr><th>项目</th><th>数值（'+site+'）</th><th>折合人民币</th></tr>';
 h+='<tr><td>固定费用</td><td>'+sym(site)+fix.toFixed(1)+'</td><td>￥'+(fix*rmb).toFixed(1)+'</td></tr>';
 h+='<tr><td>重量费用</td><td>'+sym(site)+weightFee.toFixed(1)+'</td><td>￥'+(weightFee*rmb).toFixed(1)+'</td></tr>';
 h+='<tr><th>总运费</th><th>'+sym(site)+shipLocal.toFixed(1)+'</th><th>￥'+(shipLocal*rmb).toFixed(1)+'</th></tr></table></div>';
 return h;
}
