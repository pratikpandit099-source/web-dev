function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let success = true;

      if (success) {
        resolve("Data Fetched Successfully");
      } else {
        reject("Error Fetching Data");
      }
    }, 3000);
  });
}

fetchData()
    .then((data) => {
        console.log(data);
        return `Pratik`
    })
    .then((value) => { console.log(value) })
    .catch((error) => { console.log(error) });
// promises are the manuall way of creating asyncronous
// in promise we have resolve and reject 
//to aacces resolve we use .then()=>{}
//to aacces reject we use .catch()=>{}
