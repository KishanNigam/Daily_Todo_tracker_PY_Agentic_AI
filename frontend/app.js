// ===============================
// Daily Work Tracker
// ===============================

const today = new Date();

document.getElementById("todayDate").innerHTML = today.toDateString();

const adoBtn = document.getElementById("adoBtn");
const supportBtn = document.getElementById("supportBtn");

const adoForm = document.getElementById("adoForm");
const supportForm = document.getElementById("supportForm");

// --------------------
// Tabs
// --------------------

adoBtn.onclick = () => {

    adoBtn.classList.add("active");
    supportBtn.classList.remove("active");

    adoForm.classList.remove("hidden");
    supportForm.classList.add("hidden");

}

supportBtn.onclick = () => {

    supportBtn.classList.add("active");
    adoBtn.classList.remove("active");

    supportForm.classList.remove("hidden");
    adoForm.classList.add("hidden");

}

// --------------------
// Toast
// --------------------

function showToast(text){

    const toast=document.getElementById("toast");

    toast.innerHTML=text;

    toast.style.display="block";

    setTimeout(()=>{

        toast.style.display="none";

    },2000);

}

// --------------------
// Load Entries
// --------------------

async function loadEntries(){

    const response=await fetch("/today");

    const data=await response.json();

    document.getElementById("todayHours").innerHTML=data.total_hours+" Hrs";

    const list=document.getElementById("entryList");

    list.innerHTML="";

    if(data.entries.length===0){

        list.innerHTML="<div class='empty'>No Entries Today</div>";

        return;

    }

    data.entries.forEach(item=>{

        const div=document.createElement("div");

        div.className="entryCard";

        const title=item.type==="ADO"
            ? item.story
            : item.user;

        const description=item.type==="ADO"
            ? item.work_done
            : item.description;

        div.innerHTML=`

            <div class="entryHeader">

                <span class="badge">${item.type}</span>

                <small>${item.hours} Hr</small>

            </div>

            <strong>${title}</strong>

            <div class="entryDesc">

                ${description}

            </div>

            <small style="display:block;margin-top:12px;color:#94a3b8">

                ${item.created_on}

            </small>

            <button
                class="deleteBtn"
                onclick="deleteEntry('${item.id}')">

                🗑 Delete

            </button>

        `;

        list.appendChild(div);

    });

}

// --------------------
// Delete Entry
// --------------------

async function deleteEntry(id){

    if(!confirm("Delete this entry ?")){

        return;

    }

    const response=await fetch("/delete",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify({

            id:id

        })

    });

    const result=await response.json();

    if(result.status==="success"){

        showToast("Deleted");

        loadEntries();

    }

}

// --------------------
// Save ADO
// --------------------

document.querySelector("#adoForm .saveBtn").onclick=async()=>{

    const btn=document.querySelector("#adoForm .saveBtn");

    btn.disabled=true;

    btn.innerHTML="Saving...";

    const payload={

        type:"ADO",

        story:storyNo.value.trim(),

        description:description.value.trim(),

        work_done:workDone.value.trim(),

        hours:hours.value.trim(),

        remaining:remaining.value.trim()

    };

    const response=await fetch("/save",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify(payload)

    });

    const result=await response.json();

    btn.disabled=false;

    btn.innerHTML="💾 Save Entry";

    if(result.status==="success"){

        storyNo.value="";
        description.value="";
        workDone.value="";
        hours.value="";
        remaining.value="";

        showToast("Saved ✔");

        loadEntries();

    }else{

        showToast(result.message);

    }

}

// --------------------
// Save Support
// --------------------

document.querySelector("#supportForm .saveBtn").onclick=async()=>{

    const btn=document.querySelector("#supportForm .saveBtn");

    btn.disabled=true;

    btn.innerHTML="Saving...";

    const payload={

        type:"SUPPORT",

        user:userName.value.trim(),

        description:supportDescription.value.trim(),

        hours:supportHours.value.trim()

    };

    const response=await fetch("/save",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify(payload)

    });

    const result=await response.json();

    btn.disabled=false;

    btn.innerHTML="💾 Save Entry";

    if(result.status==="success"){

        userName.value="";
        supportDescription.value="";
        supportHours.value="";

        showToast("Saved ✔");

        loadEntries();

    }else{

        showToast(result.message);

    }

}

document
.getElementById("generateReportBtn")
.onclick = async () => {

    const response = await fetch("/generate-report");

    const result = await response.json();

    if (result.status === "success") {

        showToast("CSV Generated ✔");

    }

}

loadEntries();