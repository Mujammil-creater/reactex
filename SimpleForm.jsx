import { useState }from "rect";
function SimpleForm(){
    const [name,setName] = useState("");

    const handleSubmit=(e) => {
        e.preventDefault();
        aleart(`Submited Name: ${Name}`);

    };
    return(
        <from onSubmit={handleSubmit}>
            <input
            type="text"
            value={name}
            onChange={(e) =>setName(e.target.value)}
        />
        <button type="submit">Submit</button>
        </from>
    );
}
import default SimpleForm;