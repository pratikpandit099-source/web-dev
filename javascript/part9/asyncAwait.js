function fetchUserData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject({name:"Pratik", url:"https://chaicode.com"})
        })
    })
}

async function greetUserData() {
    try {
        console.log("user data fetching...")
        let data = await fetchUserData() // await is always inside async
        console.log("data:", data);
        console.log("User Data Fetched Successfully")
    } catch (error) {
        console.error("Error fetching Data",error)
        
    }
}
greetUserData()