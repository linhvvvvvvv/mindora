// ======================================
// LẤY DANH SÁCH TEST
// ======================================

const testList =
JSON.parse(
localStorage.getItem("recommendedTests")
) || [];

let testIndex =
Number(
localStorage.getItem("currentTestIndex")
) || 0;

const currentTest =
testList[testIndex];
console.log("recommendedTests =", testList);
console.log("testIndex =", testIndex);
console.log("currentTest =", currentTest);


// ======================================
// CHỌN BỘ TEST
// ======================================

let testData;

switch(currentTest){

case "beck":

    testData = BECK;

    break;


case "zung":

    testData = ZUNG;

    break;


case "dass21":

    testData = DASS;

    break;


case "psqi":

    testData = PSQI;

    break;


default:

    alert("Không tìm thấy bài test!");

    throw new Error("Test not found");

}


// ======================================
// BIẾN
// ======================================

let questions =
testData.questions;

let current = 0;

let answers =
Array(questions.length).fill(null);

let textAnswers = {};


// ======================================
// DOM
// ======================================

const questionText =
document.getElementById("questiontext");

const answerBtns =
document.querySelectorAll(".answer");

const currentNumber =
document.getElementById("cauhoihientai");

const totalNumber =
document.getElementById("tongsocau");

const nextBtn =
document.querySelector(".next");

const backBtn =
document.querySelector(".back");

const finishBtn =
document.querySelector(".finish");

const inputBox =
document.querySelector(".traloituluan");

const input =
document.getElementById("textinput");

const tenTest =
document.querySelector(".tentest");

const soCauDaChon =
document.getElementById("socaudachon");


// ======================================
// KHỞI TẠO
// ======================================

tenTest.innerHTML =
testData.name;

totalNumber.innerHTML =
questions.length;


// ======================================
// HIỂN THỊ
// ======================================
function updateDaChon(){

    let count =
    answers.filter(
        a => a !== null
    ).length;


    soCauDaChon.innerHTML =
    count;

}

function showQuestion(){

    console.log("=====");
console.log(testList);
console.log(testIndex);
console.log(currentTest);

let q =
questions[current];

questionText.innerHTML =
q.question;

currentNumber.innerHTML =
current+1;


// reset input

if(inputBox){

inputBox.style.display="none";

}


// đáp án

answerBtns.forEach((btn,index)=>{

btn.classList.remove("selected");


if(q.options){

btn.style.display="flex";

btn.innerHTML =
q.options[index] || "";

}else{

btn.style.display="none";

}


if(answers[current]===index){

btn.classList.add("selected");
s

}

});


// input

if(q.input){

inputBox.style.display="flex";

input.value =
textAnswers[current] || "";

}

checkFinish();

}


// ======================================
// CLICK ĐÁP ÁN
// ======================================

answerBtns.forEach((btn,index)=>{

btn.onclick=function(){

    answers[current]=index;


    answerBtns.forEach(b=>{
        b.classList.remove("selected");
    });


    btn.classList.add("selected");


    updateDaChon();


    setTimeout(()=>{

        if(current < questions.length-1){

            current++;

            showQuestion();

        }

    },300);

};

});


// ======================================
// INPUT
// ======================================

if(input){

input.oninput=function(){

textAnswers[current]=
input.value;

};

}


// ======================================
// NÚT
// ======================================

nextBtn.onclick=function(){

if(current<questions.length-1){

current++;

showQuestion();

}

};


backBtn.onclick=function(){

if(current>0){

current--;

showQuestion();

}

};

function updateDaChon(){

    let count = answers.filter(
        a => a !== null
    ).length;


    soCauDaChon.innerHTML = count;

}
// ======================================
// HIỆN NÚT HOÀN THÀNH
// ======================================

function checkFinish(){

if(current===questions.length-1){

nextBtn.style.display="none";

finishBtn.style.display="block";

}else{

nextBtn.style.display="block";

finishBtn.style.display="none";

}

}


// ======================================
// TÍNH ĐIỂM
// ======================================

function calculateScore(){

let total=0;

questions.forEach((q,i)=>{

if(q.score && answers[i]!=null){

total +=
q.score[answers[i]];

}

});

return total;

}


// ======================================
// LƯU KẾT QUẢ
// ======================================

function saveResult(){

let resultData =
JSON.parse(
localStorage.getItem("testResults")
) || {};

resultData[currentTest]={

rawScore: calculateScore(),

maxScore: testData.maxScore,

answers: answers,

text: textAnswers

};

localStorage.setItem(

"testResults",

JSON.stringify(resultData)

);

}


// ======================================
// HOÀN THÀNH
// ======================================

finishBtn.onclick=function(){

saveResult();
console.log("Before ++", testIndex, testList.length);

testIndex++;
console.log("After ++", testIndex, testList.length);

if(testIndex<testList.length){

localStorage.setItem(

"currentTestIndex",

testIndex

);

location.reload();

}else{

window.location.href=

"ketquacuoi.html";

}

};


// ======================================

showQuestion();
