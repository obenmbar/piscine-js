export const getArchitects = () => {

    const architects = Array.from(document.getElementsByTagName('a'));
    
 
    const nonArchitects = Array.from(document.querySelectorAll('body > *:not(a)'));
    
    return [architects , nonArchitects];
};

export const getClassical = () => {

    const classical =  Array.from(document.getElementsByClassName('classical'));
    

    const nonClassical =  Array.from(document.querySelectorAll('a:not(.classical)'));
    
    return [classical, nonClassical];
};

export const getActive = () => {

    const activeClassicalArchitects = Array.from(document.querySelectorAll('.classical.active'));
    

    const nonActiveClassical = Array.from(document.querySelectorAll('.classical:not(.active)'));
    
    return [activeClassicalArchitects, nonActiveClassical];
};

export const getBonannoPisano =()=> {

    const bonannoPisano = document.getElementById('BonannoPisano');

    const allClassicalActive =  document.querySelectorAll('.classical.active');
    
    const remainingArchitects = Array.from(allClassicalActive).filter(
        (element) => element.id !== 'BonannoPisano'
    );
    
    return [bonannoPisano, remainingArchitects];
};