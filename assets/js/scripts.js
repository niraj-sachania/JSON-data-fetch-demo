async function getData() {
  try {
    const questionsBank = await fetch("./assets/api/questions.json");
    const data = await questionsBank.json();

    console.log(data);

    const selectValue = "medium";

    const selectedData = data[selectValue];
    console.log(selectedData);
  } catch (e) {
    console.log(e.message);
  }
}

getData();

// (async () => {
//   const questionsBank = await fetch("./assets/api/questions.json");
//   const data = await questionsBank.json();
//   //   debugger;

//   const selectValue = "medium";

//   const selectedData = data[selectValue];
//   console.log(selectedData);
// })();
