// default generic types


function createMap<K = string, V= number>(): Map<K, V>{
    return new Map<K, V>()
}


const defaultMap = createMap(); 

//frontend example
// useState is a generic hook!
//    const [value, setValue] = useState<string>("");