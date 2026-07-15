// whatever function i ginve inside format(here) that function will be executed

const formatDoc = (cmd, value=false) =>{
    if(value){
        document.execCommand(cmd, false, value);
    }
    else{
        document.execCommand(cmd);
    }
};


const handleAddLink = () => {
    const url = prompt("Enter the URL");
    if(url){
       formatDoc("createLink", url); 
    }
}

let content = document.getElementById("content");

content.addEventListener("mouseenter", ()=> {
    let anchors = content.querySelectorAll("a");
    // console.log(anchors);

    anchors.forEach((anchor) => {
        anchor.addEventListener("mouseenter", (e)=>{
            anchor.setAttribute("target","_blank");
            content.setAttribute("contentEditable","false");
        })

        anchor.addEventListener("mouseleave", (e) => {
            content.setAttribute("contentEditable", "true");
        })
    })
})

let fileName = document.getElementById("filename");
const handleFileExport = (value) => {
    if(value == 'new'){
        content.innerHTML = "";
        fileName.value = "File Name";
    }

    if(value == 'pdf'){
        html2pdf(content).save(fileName.value);
    }

    if(value == 'txt'){
        
    }
}

