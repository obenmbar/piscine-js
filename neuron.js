const neuron = (data) => {
    const result = {};

    data.forEach((str) => {
      
        const parts = str.split(' - Response: ');
        const response = parts[1];
        const leftSide = parts[0]; 

       
        const typeParts = leftSide.split(': ');
        const type = typeParts[0].toLowerCase(); 
        const content = typeParts[1];

        const key = content.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').join('_');

        
        if (!result[type]) {
            result[type] = {};
        }

        if (!result[type][key]) {
            
            const singular = type.slice(0, -1);
            
            result[type][key] = {
                [singular]: content,
                responses: []
            };
        }

        result[type][key].responses.push(response);
    });

    return result;
};