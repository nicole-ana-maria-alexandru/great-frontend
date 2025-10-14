const SUBMIT_URL = 'https://questions.greatfrontend.com/api/questions/contact-form';

export default async function submitForm(event) {
    event.preventDefault(); //1
    const form = event.target; //2

    try {
        if(form.action !== SUBMIT_URL){
            alert("Incorrect form action value");
            return;
        }

        if(form.method.toLowerCase() !== "post"){
            alert("Incorrect form method value");
            return;
        }

        const formData = new FormData(form); //3
        const response = await fetch(SUBMIT_URL, { //4
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: formData.get('name'),
                email: formData.get('email'),
                message: formData.get('message')
            }),
        });

        const text = await response.text(); //5
        alert(text);
    } catch (error) {
        alert("Error submitting form!");
    }
}

// ! NOTES

/*
1. event.preventDefault(); 
    - It stops the browser's default form submission behavior (which would normally cause a full-page reload and navigate to the action URL). 
    - This is called a "client-side" or "non-blocking" submission.

2. const form = event.target;
    - This gets a reference to the actual HTML <form> element that triggered the submission event.

3. const formData = new FormData(form);
    - new FormData(form): This creates a FormData object, which automatically collects all name/value pairs from the form's input fields (name, email, message) based on their name attributes.

4. await fetch
    - The function uses the fetch API to make an HTTP POST request to the SUBMIT_URL.
    - headers: { 'Content-Type': 'application/json' }: This header tells the server that the data being sent in the body is in JSON format.
    - body: JSON.stringify(...): It constructs a JSON string containing the form data collected earlier, mapping the input names (name, email, message) to the values retrieved from the FormData object.
    - The await keyword pauses the function until the server responds.

5. const text = await response.text();
    - The function retrieves the server's response body as plain text.
*/
