


function fetchPostData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("post data Fetched ")
            
        }, 2000);
    })
}

function commentData() {
    return new Promise((resolve) => {
        setTimeout(() => {
           resolve("comment Data fetched..") 
        }, 3000);
    })
}
async function fetchData() {
    try {
        console.log("Data Fetching...");
        const [data, comment] = await Promise.all([fetchPostData(), commentData()]);
        // const data = await fetchPostData();
        
        // const comment = await commentData();
            console.log(data);
        console.log(comment);
        
    } catch (error) {
        console.error("Error in Data Fetching")
        
    }
}
fetchData()
