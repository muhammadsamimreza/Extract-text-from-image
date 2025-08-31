const extractBtn = document.getElementById("extractBtn");
const imageInput = document.getElementById("imageInput");
const extractBox = document.getElementById("extractBox");


extractBtn.addEventListener("click",()=>{
    const images = imageInput.files[0];

    if(!images){
        extractBox.textContent = "Please insert a image";
        return;
    }
    Tesseract.recognize(
        images,
        'eng'
    ).then(({data})=>{
         extractBox.textContent = data.text;
    }).catch((error)=>{
        console.error('Error', error);
         extractBox.textContent = "Error";
    })
})