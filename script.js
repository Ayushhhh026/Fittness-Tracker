const nutrition = {
    "banana": { cal:105, protein:1.3, carbs:27, fat:0.3 },
    "apple": { cal:95, protein:0.5, carbs:25, fat:0.3 },
    "paneer": { cal:300, protein:18, carbs:6, fat:24 },
    "pizza": { cal:285, protein:12, carbs:36, fat:10 },
    "paneer pizza": { cal:300, protein:14, carbs:33, fat:12 },
    "milk": { cal:150, protein:8, carbs:12, fat:8 },
    "egg": { cal:78, protein:6, carbs:0.6, fat:5 },
    "rice": { cal:206, protein:4.3, carbs:45, fat:0.4 },
    "biryani": { cal:292, protein:12, carbs:44, fat:8 }
};

food.addEventListener("input", e=>{
    const input = e.target.value.toLowerCase().trim();
    for(let item in nutrition){
        if(input.includes(item)){
            calorie.value = nutrition[item].cal;
            protein.value = nutrition[item].protein;
            carbs.value = nutrition[item].carbs;
            fat.value = nutrition[item].fat;
            break;
        }
    }
});

// ENTER navigation
document.querySelectorAll("input").forEach((el,i,arr)=>{
    el.addEventListener("keydown", e=>{
        if(e.key === "Enter"){
            e.preventDefault();
            if(i < arr.length-1) arr[i+1].focus();
            else addItem();
        }
    });
});

let items = JSON.parse(localStorage.getItem("items")) || [];
let goal = JSON.parse(localStorage.getItem("goal")) || 0;
let totals = { cal:0, protein:0, carbs:0, fat:0 };

window.onload = ()=>{
    goalInput.value = goal;
    goalDisplay.innerText = goal;
    items.forEach(i=>{
        renderItem(i);
        totals.cal+=i.cal;
        totals.protein+=i.protein;
        totals.carbs+=i.carbs;
        totals.fat+=i.fat;
    });
    updateSummary();
};

goalInput.addEventListener("input", e=>{
    goal = parseInt(e.target.value)||0;
    localStorage.setItem("goal",JSON.stringify(goal));
    updateSummary();
});

function addItem(){
    if(!food.value.trim() || !calorie.value.trim()) return alert("Enter food & calories");

    const obj = {
        food:food.value,
        cal:+calorie.value,
        protein:+protein.value||0,
        carbs:+carbs.value||0,
        fat:+fat.value||0
    };

    items.push(obj);
    localStorage.setItem("items",JSON.stringify(items));
    renderItem(obj);

    totals.cal+=obj.cal;
    totals.protein+=obj.protein;
    totals.carbs+=obj.carbs;
    totals.fat+=obj.fat;

    updateSummary();

    food.value="";
    calorie.value="";
    protein.value="";
    carbs.value="";
    fat.value="";
    food.focus();
}

function renderItem(i){
    let li=document.createElement("li");
    li.innerHTML = `
        ${i.food} - ${i.cal} kcal<br>
        P:${i.protein}g | C:${i.carbs}g | F:${i.fat}g<br>
        <button class="del-btn" onclick="removeItem('${i.food}',${i.cal},${i.protein},${i.carbs},${i.fat})">Delete</button>
    `;
    list.appendChild(li);
}

function removeItem(f,c,p,cr,ft){
    items = items.filter(x=>!(x.food===f && x.cal===c));
    localStorage.setItem("items",JSON.stringify(items));
    totals.cal-=c;
    totals.protein-=p;
    totals.carbs-=cr;
    totals.fat-=ft;
    list.innerHTML="";
    items.forEach(renderItem);
    updateSummary();
}

function updateSummary(){
    totalCal.innerText=totals.cal;
    totalProtein.innerText=totals.protein;
    totalCarbs.innerText=totals.carbs;
    totalFat.innerText=totals.fat;
    goalDisplay.innerText=goal;
    remaining.innerText=Math.max(goal-totals.cal,0);
    updateProgress();
}

function updateProgress(){
    let percent = goal>0 ? Math.min((totals.cal/goal)*100,100):0;
    progressBar.style.width=percent+"%";
    percentText.innerText=Math.floor(percent)+"%";
}
