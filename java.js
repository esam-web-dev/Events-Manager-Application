// جبنا تاريخ اليوم ك سترينغ
// console.log(new Date())
// console.log(new Date().toISOString())
// console.log(new Date().toISOString().split('T'))
// console.log(new Date().toISOString().split('T')[0])

// window.localStorage.clear();
 

function srtMinDate() {
    let today = new Date().toISOString().split('T')[0];
    let eventdate = document.querySelector(".event-data");
    // document.querySelector(".event-data").min = today;
    eventdate.setAttribute("min",today);

    eventdate.addEventListener("input",() => {
        if(eventdate.value < today) {
            eventdate.value = today;
        }
    })
}

srtMinDate();


function addEvent() {

let eventName = document.querySelector(".event-name").value;
let eventOrganize = document.querySelector(".event-orginezer").value;
let eventDatee = document.querySelector(".event-data").value;
// عم يجبلك الميلي سكند من 1970 لحد تاريخ يلي انت عاطي يا 
let eventTimeStamp = new Date(eventDatee).getTime();
// Start Of Time ------------------ Today -------------------- Event Date

// if(eventName & eventOrganize & eventDatee) { /* يعني ازا الفاليو ترو يعني فيا قيمة*/
                                                 /* حليتة بل html */

// } else {
// alert("Please fill the inpots")
// }




// Creat Event Obj
const event = {
    name: eventName,
    date: eventDatee,
    organize: eventOrganize,
    timeStamp: eventTimeStamp
};
// 🔹 منجرب نقرأ الأحداث القديمة من localStorage.
// ظ🔹 إذا ما لقينا شي، منبدأ بمصفوفة فاضية.



const events = JSON.parse(localStorage.getItem("events")) || [];

// s.push(newItem) هو الطريقة اللي منستخدمها لإضافة عنصر جديد لمصفوفة.
// وهو أساسي هون حتى نحفظ كل الأحداث المتراكمة، مش بس آخر واحد.
events.push(event);

localStorage.setItem("events", JSON.stringify(events))
// console.log(events);




// مشان فضي الحقول

const inputs = document.querySelectorAll("input");

inputs.forEach((inpo) => {
    inpo.value = "";
})

displayEvents(); /* مشان عند اضافة الحدث يظهر تحت */
}


function displayEvents() {
    const events = JSON.parse(localStorage.getItem("events")) || []; 
    const eventsDis = document.querySelector(".eventsDisplay");
    
    eventsDis.innerHTML = ""; /* مشان وقت بدك ضيف ايفنت جديدة ماترجع ضيف الاديم مع لجديد */

    // console.log(events)
    events.forEach((ev,index) => {
        // رح نساوي معادلة الوقت
        const timeNow = new Date().getTime();
        const timeEvent = ev.timeStamp;
        const timeLift = timeEvent - timeNow; 
        /* توضيح 
            
        : هوة عطاك بل ميلي سكند  بسأل حالي كيف بدي جيب منا الايام والكسور الباقية من الايام هية ساعات بس عم تجيك بل ميلي سكند انت عم تحولة لساعات
        */

        const days = Math.floor(timeLift / (1000 * 60 * 60 * 24))
        const hours = Math.floor(timeLift % (1000 * 60 * 60 * 24) / (1000 * 60 * 60 ) )
        const mints = Math.floor(timeLift % (1000 * 60 * 60) / (1000 * 60) )
        const seconds = Math.floor(timeLift % (1000 * 60) / (1000) )

        const countdawn = `${days}d ${hours}h ${mints}m ${seconds}s`

        // innerHTML = "..."	//يمسح كل المحتوى ويحط الجديد فقط.
        // innerHTML += "..."	//يضيف الجديد فوق الموجود (ما يمسح شيء).
        eventsDis.innerHTML += 
        `
        <div class = "event">
            <h3>${ev.name}</h3>
            <p><span>By</span>${ev.organize}</p>
            <p><span>on</span>${ev.date}</p>
            <p><span>Time Left</span>${countdawn}</p>
            <button onclick="deletEvent(${index})">Delet</button>
        </div>
        `
        // console.log(ev.name)
        
    })
}


displayEvents(); /* مشان وقت يعمل ريفرش يتم ظاهرين ما يروحو */



function deletEvent(index) {

const events = JSON.parse(localStorage.getItem("events"));
// console.log(events)
events.splice(index,1);
localStorage.setItem("events", JSON.stringify(events));
displayEvents();
}





setInterval(displayEvents,1000)