import React, {useState} from 'react'

const Formvalidation = () => {
  const [email, setEmail] = useState('')
function handleSubmit(e){
  e.preventDefault();
  if(email === '')
    alert('Please enter your email');
  if(password === '')
    alert('Please enter your password');
}
const [password, setPassword] = useState('');
  return (
    <div>
        <h1>Form Validation</h1>
        <form>
            <input type="text" placeholder="Enter your first name" />
            <input type="text" placeholder="Enter your last name" />
            <br />
            <br />
            <input 
              type="email" 
              placeholder='Enter your email' 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <br />
            <br />
            <input 
              type="password" 
              placeholder='Enter your password' 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <input 
              type="password" 
              placeholder='Confirm your password' 
            />
            <br />
            <br />
            <input type="date" />
            <input type="radio" name="gender" value="male" />
            <label>Male</label>
            <input type="radio" name="gender" value="female" />
            <label>Female</label>
            <input type="radio" name="gender" value="other" />
            <label>Other</label>
            <br />
            <br />
            <select>
                 <option value="" disabled selected>select course</option>
                 <option value="course1">Course 1</option>
                 <option value="course2">Course 2</option>
                 <option value="course3">Course 3</option>
            </select>
            <br />
            <br />
            <input type="checkbox" /> <label>HTML</label>
            <input type="checkbox" /> <label>CSS</label>
            <input type="checkbox" /> <label>JavaScript</label>
            <input type="checkbox" /> <label>React</label>
            <br />
            <br />
            <input type="text" placeholder="Enter your address" />
            <br />
            <br />
            <input type="checkbox" /> <label>I agree to the terms and conditions</label>
            <button onClick={handleSubmit}>Submit</button>   
      </form>
       
    </div>
  )
}

export default Formvalidation