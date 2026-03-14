const comments = [
    {
        name:"17t",
        comment:
              "bts to be the best",
        time:"Thu Jan 11 2024" ,             
    },
    {
        name:"JIN",
        comment:
              "我希望你们知道，你们的存在对于某人是幸福。",
        time:"Wen Dec 4 2024" ,             
    },
    {
        name:"SUGA",
        comment:
              "静止不动的石头必然会爬满青苔。",
        time:"Sta Mar 9 2024" ,             
    },
    {
        name:"J-HOPE",
        comment:
              "我是我自己的希望。",
        time:"Sun Jan 18 2024" ,             
    },
    {
        name:"RM",
        comment:
              "虽然Love yourself已经结束，让我们找新的方式更加爱自己吧。",
        time:"Thu Ste 12 2024" ,             
    },
    {
        name:"JIMIN",
        comment:
              "沉浸在任何不必要的情绪中的时间都非常可惜。",
        time:"Sun Oct 13 2024" ,             
    },
    {
        name:"V",
        comment:
              "我在这里放弃的话，我就不是我人生的主角了,请不要因为无法从任何人那里获得安慰而伤心。",
                   
        time:"Mon Dec 30 2024" ,             
    },
    {
        name:"JUNGKOOK",
        comment:
              "不要骄傲，要保持谦逊，要始终维持学习的姿态。我是我自己的榜样，我想跟随我自己。",
        time:"Suu Ste 1 2024" ,             
    },
];
const commentsBox = document.querySelector('#comments');
let nameInput = document.querySelector('#name');
let commentInput = document.querySelector('#comment');
const btnSubmit = document.querySelector("#btn-submit");
const btnClose =document.querySelector(".btn-close");
const rennderComments=function(comments){
    commentsBox.innerHTML=""
    comments.forEach((item) => {
     commentsBox.insertAdjacentHTML(
           'beforeend',
          `<hr>
        <h4>
            <span>${item.name}</span>
            <span class="date">${item.time}</span>
        </h4>
        <p>${item.comment} </p>
          `
        )
    }
    )
}

rennderComments(comments);

btnSubmit.onclick = function(){
    let nameStr = nameInput.value.replace(/<(\/?\w+)>/g, "&lt;$1&gt;");
    let commentStr = commentInput.value.replace(/<(\/?\w+)>/g, "&lt;$1&gt;");
    comments.unshift(
        {
            name:nameStr,
            comment:commentStr,
            time:new Date(),
        }
    );
    rennderComments(comments);
}

let isClosed = false;
btnClose.onclick = function(){
    if(!isClosed){
        btnClose.textContent="start messaging";
    }else{
        btnClose.textContent="close messaging";
    }
    nameInput.disabled=!nameInput.disabled;
    commentInput.disabled=!commentInput.disabled;
    btnSubmit.disabled=!btnSubmit.disabled;
    isClosed=!isClosed;
}
