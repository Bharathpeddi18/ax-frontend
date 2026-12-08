'use client';
import './login.css'

import AXButton from '@/ax-reusable-components/ax-button/ax-button';
import AXCard from '@/ax-reusable-components/ax-card/ax-card';
import AXInputText from '@/ax-reusable-components/ax-input/ax-input-text/ax-input-text';
import AXInputPassword from '@/ax-reusable-components/ax-input/ax-input-password/ax-input-password';
import { useContext, useState } from 'react';
import bgLogin from '@/assets/images/bg-login.png';
import ApplicationLogo from '../../assets/images/application-logo.png';
import { useRouter } from 'next/navigation';
import { serviceUserLogin } from './service';
import { I_LoginForm } from './types';
import { ROUTERS_PATHS } from '../../../global-config';
import { userContext } from '@/contexts/user-context';

export const Login = () => {
  const {setUserData} = useContext(userContext)
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<I_LoginForm>({
    mobileNumber: '',
    password: ''
  })
  const [formErrorData, setFormErrorData] = useState<Record<keyof I_LoginForm, boolean>>({
    mobileNumber: false,
    password: false
  })

  const validate = (data:I_LoginForm) => {
    const errors = {
        mobileNumber: !/^[6-9]\d{9}$/.test(data.mobileNumber),
        password: !data.password
    };

    setFormErrorData(errors);

    return !errors.mobileNumber && !errors.password;
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const trimmedFormData: I_LoginForm = {
      mobileNumber: formData.mobileNumber.trim(),
      password: formData.password.trim()
    }

    if (!validate(trimmedFormData)) return;

    try {
      setIsLoading(true)
      const userDetails = await serviceUserLogin(trimmedFormData)
      setUserData(userDetails)
      console.log('Login successful: ')
      console.log(userDetails)
      // router.push(ROUTERS_PATHS.dashboardStudent)
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main
      className="ax-h-screen ax-w-screen ax-flex ax-items-center ax-justify-center ax-p-4"
      style={{
        backgroundImage: `url(${bgLogin.src})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="ax-w-full ax-max-w-md">
        <AXCard
          propsClassName="ax-bg-white"
          propsSize="lg"
          propsHeaderClassName="ax-pb-0 ax-border-0"
          propsBodyClassName='ax-login-h'
          propsHeader={
            <>
              <div className="ax-flex ax-flex-col ax-gap-1 ax-items-center">
                <img
                  src={ApplicationLogo.src}
                  alt="AstraX Logo"
                  width={60}
                  height={60}
                />
                <span className="ax-text-sm ax-text-gray-600 ax-font-medium ax-line-clamp-1">AstraX</span>
                <p className="ax-text-sm ax-text-gray-600">
                  Sign in to continue to your portal.
                </p>
              </div>
            </>
          }
          propsBody={
            <form noValidate onSubmit={handleLogin} className="ax-flex ax-flex-col ax-gap-1">
              <div className="ax-flex ax-flex-col ax-gap-2">
                <div className="ax-flex ax-flex-col">
                  <AXInputText
                    propsLabel="Mobile Number"
                    propsPlaceholder="Ex: 9876543210"
                    propsClassName="ax-w-full"
                    propsValue={formData.mobileNumber}
                    propsOnChange={(e) => setFormData(prev => ({...prev, mobileNumber: e.target.value}))}
                    propsHasError={formErrorData.mobileNumber}
                  />
                </div>
                <div className="ax-flex ax-flex-col ax-gap-1">
                  <div className="ax-flex ax-flex-col">
                    <AXInputPassword
                      propsLabel="Password"
                      propsPlaceholder="Enter your password"
                      propsClassName="ax-w-full"
                      propsValue={formData.password}
                      propsOnChange={(e) => setFormData(prev => ({...prev, password: e.target.value}))}
                      propsHasError={formErrorData.password}
                    />
                  </div>
                </div>
              </div>

              {/* Login */}
              <AXButton
                propsLabel={isLoading ? 'Signing In...' : 'Sign In'}
                propsType='submit'
                propsSize="md"
                propsClassName="ax-bg-coral ax-text-white ax-rounded-md ax-w-full ax-mt-2 hover:ax-opacity-90 ax-transition-opacity"
                propsDisabled={isLoading}
                propsLoading={isLoading}
              />
            </form>
          }
        />
      </div>
    </main>
  );
};

export default Login;