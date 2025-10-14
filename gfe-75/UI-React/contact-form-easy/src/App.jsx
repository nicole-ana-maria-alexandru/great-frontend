import submitForm from './submitForm';

export default function App() {
  return (
    <form
      // Ignore the onSubmit prop, it's used by GFE to
      // intercept the form submit event to check your solution.
      onSubmit={submitForm}
      action="https://questions.greatfrontend.com/api/questions/contact-form"
      method="post">
      <div>
        <label htmlFor="name-input">Name</label>
        <input id="name-input" name="name" type="text" />
      </div>
      <div>
        <label htmlFor="email-input">Email</label>
        <input id="email-input" name="email" type="email" />
      </div>
      <div>
        <label htmlFor="message-input">Message</label>
        <textarea
          id="message-input"
          name="message"></textarea>
      </div>
      <div>
        <button>Send</button>
      </div>
    </form>
  );
}

// ? THE REQUIREMENTS

/*
? Requirements
? The form should contain the following elements:
  ? Name field.
  ? Email field.
  ? Message field. Since the message can be long, a <textarea> will be more suitable.
  ? Submit button
    ? Contains the text "Send".
    ? Clicking on the submit button submits the form.
? The form and submission should be implemented entirely in HTML. Do not use any JavaScript or framework-specific features for this question.
? There is no need to do any client-side validation on the fields. Validation will be done on the server side.

? Submission API
? Upon submission, POST the form data to https://questions.greatfrontend.com/api/questions/contact-form with the following fields in the request body: name, email, message.

? If all the form fields are correctly filled up, you will see an alert containing a success message. Congratulations!
*/
