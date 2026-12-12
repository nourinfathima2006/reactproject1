import { useState , useEffect } from 'react';
function Comp2() {
    const [count, setCount] = useState(0);
    const [username, setUsername] = useState('');
    useEffect(() => {
        alert("Welcome to react!");
    }, []);
    return (
        <div>
            <h1>Count: {count}</h1>
            <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your name"
            />
            <p>Hello, {username}!</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
        </div>
    );
}
export default Comp2;
