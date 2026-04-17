


export function debounce (func, timeout=300){
    let timer;
    const debounced =  (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
           func(...args);
        }, timeout)
    }

    debounced.cancel = () => clearTimeout(timer);
    return debounced;
}