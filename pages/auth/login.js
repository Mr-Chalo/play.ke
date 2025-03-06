export default function Login() {
    return <>
        <div className="login_page">
            <div className="login_form">
                <h2 data-aos="fade-down">Sign in to your account</h2>
                <form>
                    <div className="login_input" data-aos="fade-up">
                        <label htmlFor="email">Username or Email</label>
                        <input type="text" name='email' required />
                    </div>
                    <div className="login_input" data-aos="fade-up">
                        <label htmlFor="password">Password</label>
                        <input type="password" name='password' required />
                    </div>
                    <div className="remforget_login">
                        <div className="reme_login" data-aos="fade-right">
                            <input type="checkbox" name="rememberme" value="forever" />
                            <label htmlFor="rememberme">Remember Me</label>
                        </div>
                        <div data-aos="fade-left"><a href="/">Forget Password?</a></div>
                    </div>
                    <div className="login_button" data-aos="fade-up">
                        <button type="submit">LOG IN</button>
                    </div>
                </form>
            </div>
        </div>
    </>
}