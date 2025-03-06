export default function Signup() {
    return <>
        <div className="signup_page">
            <div className="singup_form">
                <h2 className="mb-1" data-aos="fade-up">Don't have an account? Register now.</h2>
                <p>Welcome to Plahost. We're excited to have you on board. By creating an account with us, you'll gain access to a range of benefits and convenient features that will enhance your car rental experience.</p>
                <form className="mt-2">
                    <div className="login_input" data-aos="fade-right">
                        <label htmlFor="uemail">Username or Email:</label>
                        <input type="text" name='uemail' required />
                    </div>
                    <div className="login_input" data-aos="fade-left">
                        <label htmlFor="email">Email Address:</label>
                        <input type="text" name='email' required />
                    </div>
                    <div className="login_input" data-aos="fade-right">
                        <label htmlFor="password">Password</label>
                        <input type="password" name='password' required />
                    </div>
                    <div className="login_input" data-aos="fade-left">
                        <label htmlFor="cpassword">Confirm Password:</label>
                        <input type="password" name='cpassword' required />
                    </div>
                   
                    <div className="login_button">
                        <button type="submit">CREATE ACCOUNT</button>
                    </div>
                </form>
            </div>
        </div>
    </>
}