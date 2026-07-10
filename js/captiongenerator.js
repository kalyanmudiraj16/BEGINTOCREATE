document.addEventListener("DOMContentLoaded", () => {


    const generateBtn = document.getElementById("generate-btn");


    const descriptionInput = document.getElementById("post-description");


    const resultBox = document.getElementById("result-box");



    if (!generateBtn) {

        console.log("Generate button not found");

        return;

    }



    generateBtn.addEventListener("click", () => {


        const description = descriptionInput.value.trim();



        if (description === "") {

            alert("Please describe your post first.");

            return;

        }



        resultBox.style.display = "block";


        resultBox.innerHTML = `

            <h3>
            Generating captions... ✨
            </h3>

        `;



        setTimeout(() => {


            resultBox.innerHTML = `

            <h3>
            Generated Captions ✨
            </h3>


            <p>
            🔥 ${description} — turning moments into memories.
            </p>


            <p>
            ✨ Create. Inspire. Share your story with the world.
            </p>


            <p>
            🚀 Every picture has a story. Let yours be unforgettable.
            </p>

            `;


        },1500);



    });


});