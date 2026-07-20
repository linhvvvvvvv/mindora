console.log("ketquacuoi loaded");

const results =
JSON.parse(localStorage.getItem("testResults")) || {};


// ================= HEALTH SCORE =================

let energy = 100;
let anxiety = 100;
let stress = 100;
let sleep = 100;


// Trầm cảm

if(results.beck){

    energy =
    100 - (results.beck.score / 63 * 100);

}

else if(results.dass21?.depression !== undefined){

    energy =
    100 - (results.dass21.depression / 14 * 100);

}


// Lo âu

if(results.zung){

    anxiety =
    100 - (((results.zung.score - 20) / 60) * 100);

}

else if(results.dass21?.anxiety !== undefined){

    anxiety =
    100 - (results.dass21.anxiety / 14 * 100);

}


// Stress

if(results.dass21?.stress !== undefined){

    stress =
    100 - (results.dass21.stress / 17 * 100);

}


// Giấc ngủ

if(results.psqi){

    sleep =
    100 - (results.psqi.score / 21 * 100);

}



energy = Math.max(0,Math.min(100,energy));
anxiety = Math.max(0,Math.min(100,anxiety));
stress = Math.max(0,Math.min(100,stress));
sleep = Math.max(0,Math.min(100,sleep));



let healthFactors=[];


if(results.beck || results.dass21)
healthFactors.push(energy);


if(results.zung || results.dass21)
healthFactors.push(anxiety);


if(results.dass21)
healthFactors.push(stress);


if(results.psqi)
healthFactors.push(sleep);



const mentalScore =
healthFactors.length
?
healthFactors.reduce((a,b)=>a+b,0)/healthFactors.length
:
100;



function toLevel(score){

if(score>=76) return 4;
if(score>=51) return 3;
if(score>=26) return 2;

return 1;

}


const energyLevel = toLevel(energy);
const anxietyLevel = toLevel(anxiety);
const sleepLevel = toLevel(sleep);
const stressLevel = toLevel(stress);



function getColor(score){

if(score>=76)
return "#58C472";

if(score>=51)
return "#FFD95A";

if(score>=26)
return "#FF9636";

return "#FF5A5A";

}



function setBar(id,score){

const bar =
document.getElementById(id);

if(!bar) return;

bar.style.width =
score+"%";

bar.style.background =
getColor(score);

}



setBar("nangluong_bar",energy);
setBar("loau_bar",anxiety);
setBar("giacngu_bar",sleep);
setBar("apluc_bar",stress);

setBar("thanhnho_nangluong",energy);
setBar("thanhnho_loau",anxiety);
setBar("thanhnho_giacngu",sleep);
setBar("thanhnho_apluc",stress);



// ================= CÂY BIG FIVE =================


const answers =
JSON.parse(localStorage.getItem("personalityAnswers")) || [];


let traits={

openness:0,

conscientiousness:0,

extraversion:0,

agreeableness:0,

emotionalStability:0

};



function calculateScore(answer,reverse=false){

if(!answer) return 0;


let score =
5-answer;


if(reverse)
score=answer;


return score;

}



if(answers.length===10){


traits.openness =
calculateScore(answers[0])+
calculateScore(answers[1],true);



traits.conscientiousness =
calculateScore(answers[2])+
calculateScore(answers[3],true);



traits.extraversion =
calculateScore(answers[4])+
calculateScore(answers[5],true);



traits.agreeableness =
calculateScore(answers[6])+
calculateScore(answers[7],true);



traits.emotionalStability =
calculateScore(answers[8])+
calculateScore(answers[9],true);


}



let maxScore =
Math.max(...Object.values(traits));



let treeName="";
let treeImage="";
let treeText="";



if(traits.openness===maxScore){

treeName="Hoa Bồ Công Anh";

treeImage="element/hoaboconganh.svg";

treeText=
"Hoa Bồ Công Anh đại diện cho sự cởi mở, sáng tạo và tinh thần khám phá.";

}



else if(traits.conscientiousness===maxScore){

treeName="Hoa Sen";

treeImage="element/hoasen.svg";

treeText=
"Hoa Sen đại diện cho sự trách nhiệm, kiên trì và khả năng tổ chức.";

}



else if(traits.extraversion===maxScore){

treeName="Hoa Hướng Dương";

treeImage="element/hoahuongduong.svg";

treeText=
"Hoa Hướng Dương đại diện cho năng lượng tích cực và sự kết nối với mọi người.";

}



else if(traits.agreeableness===maxScore){

treeName="Cây Liễu";

treeImage="element/caylieu.svg";

treeText=
"Cây Liễu đại diện cho sự đồng cảm và khả năng thấu hiểu người khác.";

}



else{

treeName="Cây Sồi";

treeImage="element/cây sồi.svg";

treeText=
"Cây Sồi đại diện cho sự ổn định, khả năng thích nghi và sự vững vàng.";

}



document.getElementById("anhcay").src =
treeImage;

document.getElementById("tencay").innerHTML =
treeName;

document.getElementById("tencaygioithieu").innerHTML =
treeName;

document.getElementById("gioithieucay").innerHTML =
treeText;


let intro="";


if(mentalScore>=76){

intro =
"Kết quả sàng lọc cho thấy sức khỏe tinh thần của bạn nhìn chung đang ở trạng thái khá ổn định và có khả năng thích nghi tốt với các yêu cầu trong cuộc sống.";

}

else if(mentalScore>=51){

intro =
"Kết quả sàng lọc cho thấy sức khỏe tinh thần của bạn nhìn chung tương đối ổn định, tuy nhiên vẫn có một số yếu tố cần được quan tâm thêm.";

}

else if(mentalScore>=26){

intro =
"Kết quả sàng lọc cho thấy sức khỏe tinh thần của bạn có một số dấu hiệu cần được theo dõi và chăm sóc thêm.";

}

else{

intro =
"Kết quả sàng lọc cho thấy sức khỏe tinh thần của bạn hiện có một số yếu tố cần được quan tâm và theo dõi thêm.";

}


document.getElementById("loidanchung").innerHTML =
intro;

function factorComment(type,score){


if(type==="energy"){

if(score>=76)
return "Nguồn năng lượng của bạn đang ở mức tốt. Bạn có khả năng duy trì các hoạt động học tập, làm việc và sinh hoạt hằng ngày một cách ổn định.";

if(score>=51)
return "Nguồn năng lượng của bạn nhìn chung tương đối ổn định, tuy nhiên đôi khi bạn vẫn có thể cảm thấy mệt mỏi hoặc cần thêm thời gian để phục hồi.";

if(score>=26)
return "Nguồn năng lượng của bạn có dấu hiệu giảm. Bạn nên cân bằng giữa học tập, công việc và nghỉ ngơi.";

return "Nguồn năng lượng đang ở mức thấp. Bạn nên dành nhiều thời gian nghỉ ngơi và chăm sóc bản thân.";

}



if(type==="anxiety"){

if(score>=76)
return "Mức độ lo âu hiện ở mức thấp, cho thấy khả năng kiểm soát cảm xúc và thích nghi khá tốt.";

if(score>=51)
return "Bạn đôi khi xuất hiện cảm giác lo lắng trước một số tình huống nhưng vẫn có khả năng kiểm soát.";

if(score>=26)
return "Các biểu hiện lo âu có xu hướng xuất hiện thường xuyên hơn và có thể ảnh hưởng đến sinh hoạt.";

return "Lo âu là yếu tố cần được quan tâm. Bạn nên theo dõi thêm và cân nhắc trao đổi với chuyên gia nếu kéo dài.";

}



if(type==="sleep"){

if(score>=76)
return "Giấc ngủ của bạn đang ở trạng thái tốt, thời gian nghỉ ngơi nhìn chung ổn định.";

if(score>=51)
return "Giấc ngủ tương đối ổn định nhưng đôi khi có thể xuất hiện tình trạng khó ngủ hoặc ngủ chưa sâu.";

if(score>=26)
return "Chất lượng giấc ngủ có dấu hiệu giảm và có thể ảnh hưởng đến khả năng phục hồi.";

return "Giấc ngủ cần được quan tâm nhiều hơn. Bạn nên xây dựng thói quen nghỉ ngơi hợp lý.";

}



if(type==="stress"){

if(score>=76)
return "Mức áp lực hiện ở mức thấp, khả năng cân bằng giữa học tập, công việc và cuộc sống khá tốt.";

if(score>=51)
return "Bạn vẫn kiểm soát được áp lực, tuy nhiên đôi lúc có thể cảm thấy căng thẳng.";

if(score>=26)
return "Bạn đang chịu một lượng áp lực tương đối lớn, nên dành thêm thời gian thư giãn.";

return "Áp lực là yếu tố cần được quan tâm. Bạn nên cân nhắc chia sẻ với người thân hoặc chuyên gia khi cần.";

}


}



document.getElementById("nangluong_text").innerHTML =
factorComment("energy",energy);


document.getElementById("loau_text").innerHTML =
factorComment("anxiety",anxiety);


document.getElementById("giacngu_text").innerHTML =
factorComment("sleep",sleep);


document.getElementById("apluc_text").innerHTML =
factorComment("stress",stress);

const factors=[

{
name:"năng lượng",
problem:5-energyLevel
},

{
name:"lo âu",
problem:5-anxietyLevel
},

{
name:"giấc ngủ",
problem:5-sleepLevel
},

{
name:"áp lực",
problem:5-stressLevel
}

];


factors.sort(
(a,b)=>b.problem-a.problem
);



const attention =
factors.filter(
f=>f.problem>=3
);

let summary="";


if(attention.length===0){

summary =
"Dựa trên kết quả sàng lọc, các yếu tố về năng lượng, lo âu, giấc ngủ và áp lực hiện chưa ghi nhận dấu hiệu cần quan tâm đáng kể.";

}


else if(attention.length===1){

summary =
"Dựa trên kết quả sàng lọc, "
+
attention[0].name
+
" là yếu tố cần được quan tâm nhiều nhất và có thể cần theo dõi thêm trong thời gian tới.";

}


else{


let list =
attention.map(x=>x.name);


summary =
"Dựa trên kết quả sàng lọc, "
+
list.slice(0,-1).join(", ")
+
" và "
+
list[list.length-1]
+
" là những yếu tố cần được quan tâm nhiều hơn trong thời gian tới.";

}



document.getElementById("tonghopnhanxet").innerHTML =
summary;


let advice="";


const worst =
Math.max(
...factors.map(f=>f.problem)
);



if(attention.length===0){


advice =
"Bạn nên tiếp tục duy trì lối sống lành mạnh, cân bằng giữa học tập, công việc, nghỉ ngơi và các hoạt động chăm sóc sức khỏe tinh thần.";

}


else if(worst<=2){


advice =
"Đây là kết quả sàng lọc ban đầu và không thay thế cho chẩn đoán y khoa. Bạn nên tiếp tục theo dõi những thay đổi của bản thân, duy trì các thói quen tích cực và cân nhắc trao đổi với bác sĩ hoặc chuyên gia tâm lý nếu cần.";

}


else{


advice =
"Đây là kết quả sàng lọc ban đầu và không thay thế cho chẩn đoán y khoa. Bạn nên cân nhắc tham khảo ý kiến bác sĩ hoặc chuyên gia tâm lý để được đánh giá chuyên sâu hơn và nhận được hướng hỗ trợ phù hợp.";

}



document.getElementById("khuyennghi").innerHTML =
advice;


document.getElementById("lienhebacsi").onclick=function(){

window.location.href="lienhe.html";

};