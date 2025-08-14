async function getNASAData(NASAName){
    const response = await fetch('https://api.nasa.gov/ ')
    const data = await response.json()
    console.log(data)
}

getNASAData('')