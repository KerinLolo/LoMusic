import { useNavigate } from 'react-router';
import './Login.css'
import { useState } from 'react';
import AuthApi from '@/viewmodles/api/auth';
function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    let navigate = useNavigate();
    return(
        <>
        <div className='login'>
            <div className='login__container'>
                <h1>LoMusic</h1>
                <form>
                    <h5>用户名</h5>
                    <input type='text' className='input-login' value={username} onChange={(e) => setUsername(e.target.value)} />
                    <h5>密码</h5>
                    <input type='password' className='input-login' value={password} onChange={(e) => setPassword(e.target.value)} />
                    <button type='button' onClick={
                        async ()=>{
                            if (await AuthApi.login({name:username,password:password})){
                                navigate("/app");
                            }
                            else{
                                alert("用户名或密码错误");
                            }
                        }
                    } >登入</button>
                    <div>
                        <span>密码忘了?</span>
                        <span>注册</span>
                    </div>
                </form>
            </div>
        </div>
        </>
    );
}
export default Login;