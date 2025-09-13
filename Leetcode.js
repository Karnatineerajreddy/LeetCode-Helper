// document.getElementById("getHelpBtn").addEventListener("click", async () => {
//   const description = document.getElementById("discription").value.trim();
//   const outputArea = document.createElement("p");

//   if (!description) {
//     outputArea.innerText = "Please enter a description first.";
//     document.querySelector(".discription").appendChild(outputArea);
//     return;
//   }

//   try {
//     const response = await fetch("http://localhost:3000/leetcode", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ code: description })
//     });

//     const data = await response.json();
//     outputArea.innerText = `💡 Hint: ${data.hint}`;
//     document.querySelector(".discription").appendChild(outputArea);
//   } catch (error) {
//     console.error("API call failed:", error);
//     outputArea.innerText = "Error fetching hint.";
//     document.querySelector(".discription").appendChild(outputArea);
//   }
// });
















document.getElementById("getHelpBtn").addEventListener("click",async()=>{
  const question=document.getElementById("question");
  const add=document.getElementById("answer");
  const add2=document.getElementById("url");
  const addURl=document.createElement("a");


  
  try{
    const result= await fetch("http://localhost:5000/leetcode",{
      method : "POST",
      headers : {
        "Content-Type": "application/json",
      },
      body :JSON.stringify({code:question.value}),
    })
    const ans = await result.json();
    console.log(ans);
    add.innerHTML=`💡 Hint:${ans.hint}`;
      addURl.textContent = "💡 Youtube Link";
        addURl.href = ans.link;
        addURl.target="__blank";

        // Corrected: You must append the new element to an existing element in the DOM,
        // such as 'add2' or another parent element, not 'document'.
        add2.appendChild(addURl);
    // document.querySelector(".question").appendChild(add);

  }
  catch(err){
    console.log(err);
  }
  

})
