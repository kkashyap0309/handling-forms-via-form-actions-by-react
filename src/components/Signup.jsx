import { useActionState } from "react";
import {
  isEmail,
  isNotEmpty,
  hasMinLength,
  isEqualToOtherValue,
} from "../util/validation.js";
export default function Signup() {
  //Since this method is called by react it needs two params. First one will hold the previous formData state and
  //formData which is passed after we click on submit button. But for the first time prevFormState will be empty
  function signupFormAction(prevFormState, formData) {
    const email = formData.get("email");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirm-password");
    const role = formData.get("role");
    const terms = formData.get("terms");
    const acquisitions = formData.getAll("acquisition");
    const firstName = formData.get("first-name");
    const lastName = formData.get("last-name");

    const errors = [];

    if (!isEmail(email)) {
      errors.push("Enter a valid Email");
    }

    if (!isNotEmpty(password) || !hasMinLength(password, 5)) {
      errors.push("Password length shold be at least of Five Characters");
    }

    if (!isEqualToOtherValue(password, confirmPassword)) {
      errors.push("Password did not match");
    }

    if (!isNotEmpty(role)) {
      errors.push("Select a role");
    }

    if (acquisitions.length === 0) {
      errors.push("Select one reach out mode");
    }

    if (!terms) {
      errors.push("Check terms and conditions");
    }

    if (!isNotEmpty(firstName) || !isNotEmpty(lastName)) {
      errors.push("Enter FirstName and LastName");
    }

    if (errors.length > 0) {
      return {
        errors,
        enteredValues: {
          email,
          password,
          confirmPassword,
          firstName,
          lastName,
          role,
          terms,
          acquisitions,
        },
      };
    } else {
      return { errors: null };
    }
  }

  // to get hold of data using the form action we use reacts custom hook which is useActionState.
  //it accepts the fom submission action method viz signFormAction as first param and one initial value as
  //second params. It returns the state of the form submitted like what we return from the form and formAction
  // is our form action which we get with extra features which react provides

  const [formState, formActions] = useActionState(signupFormAction, {
    errors: null,
  });

  return (
    <form action={formActions}>
      <h2>Welcome on board!</h2>
      <p>We just need a little bit of data from you to get you started 🚀</p>

      <div className="control">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          defaultValue={formState.enteredValues?.email}
        />
      </div>

      <div className="control-row">
        <div className="control">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            defaultValue={formState.enteredValues?.password}
          />
        </div>

        <div className="control">
          <label htmlFor="confirm-password">Confirm Password</label>
          <input
            id="confirm-password"
            type="password"
            name="confirm-password"
            defaultValue={formState.enteredValues?.confirmPassword}
          />
        </div>
      </div>

      <hr />

      <div className="control-row">
        <div className="control">
          <label htmlFor="first-name">First Name</label>
          <input
            type="text"
            id="first-name"
            name="first-name"
            defaultValue={formState.enteredValues?.firstName}
          />
        </div>

        <div className="control">
          <label htmlFor="last-name">Last Name</label>
          <input
            type="text"
            id="last-name"
            name="last-name"
            defaultValue={formState.enteredValues?.lastName}
          />
        </div>
      </div>

      <div className="control">
        <label htmlFor="phone">What best describes your role?</label>
        <select
          id="role"
          name="role"
          defaultValue={formState.enteredValues?.role}
        >
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="employee">Employee</option>
          <option value="founder">Founder</option>
          <option value="other">Other</option>
        </select>
      </div>

      <fieldset>
        <legend>How did you find us?</legend>
        <div className="control">
          <input
            type="checkbox"
            id="google"
            name="acquisition"
            value="google"
            defaultChecked={formState.enteredValues?.acquisitions.includes(
              "google"
            )}
          />
          <label htmlFor="google">Google</label>
        </div>

        <div className="control">
          <input
            type="checkbox"
            id="friend"
            name="acquisition"
            value="friend"
            defaultChecked={formState.enteredValues?.acquisitions.includes(
              "friend"
            )}
          />
          <label htmlFor="friend">Referred by friend</label>
        </div>

        <div className="control">
          <input
            type="checkbox"
            id="other"
            name="acquisition"
            value="other"
            defaultChecked={formState.enteredValues?.acquisitions.includes(
              "other"
            )}
          />
          <label htmlFor="other">Other</label>
        </div>
      </fieldset>

      <div className="control">
        <label htmlFor="terms-and-conditions">
          <input
            type="checkbox"
            id="terms-and-conditions"
            name="terms"
            defaultValue={formState.enteredValues?.terms}
          />
          I agree to the terms and conditions
        </label>
      </div>
      <div className="control-error">
        {formState.errors && (
          <ul>
            {formState.errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        )}
      </div>

      <p className="form-actions">
        <button type="reset" className="button button-flat">
          Reset
        </button>
        <button className="button">Sign up</button>
      </p>
    </form>
  );
}
