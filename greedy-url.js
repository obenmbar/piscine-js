const PARAM_COUNT_PATTERN = /[?&][^=]+=[^&]+/g;



const getURL = (dataSet) => {
    const pattern = /https?:\/\/\S+/g
    return dataSet.match(pattern) || []
}

const greedyQuery = (dataSet) => {
   
    const allUrls = getURL(dataSet);
    
   
    const result = allUrls.filter(url => {
        return countParams(url) >= 3;
    });

    return result;
};


const notSoGreedy = (dataSet) => {
 
    const allUrls = getURL(dataSet);

    const result = allUrls.filter(url => {
        const count = countParams(url);
        return count === 2 || count === 3;
    });
    
    return result;
};   

const countParams = (url) => {
    const matches = url.match(PARAM_COUNT_PATTERN);
    return matches ? matches.length : 0;
};
