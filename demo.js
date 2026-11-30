function askModel(delay) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("AI: I recommend an accessible trip to Marrakech.");
        }, delay);
    });
}

function timeout(ms) {
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject(new Error("Model timeout"));
        }, ms);
    });
}

async function getRecommendation(delay) {
    try { 
        return await Promise.race([
            askModel(delay),
            timeout(2000)
        ]);
    } catch (error) {
    return "Fallback: Browse our verified accessible trips.";
    }
}

(async () => {
    console.log("Normal model:");
    console.log(await getRecommendation(500));

    console.log("\nSlow model:");
    console.log(await getRecommendation(5000));
})();